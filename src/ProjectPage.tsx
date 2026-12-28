import { useEffect } from "react"
import type { Media, Project, Section, TestRound } from "./content/types"
import { projects } from "./content"
import { useLang, type Localized } from "./i18n"
import RichText from "./RichText"
import { isTodo, isVisible } from "./content/todo"
import { Explorer } from "./Blocks"
import { pad, ProjectFooter, SeriesGrid } from "./Editorial"
import { MediaItem } from "./Media"
import Mark from "./Mark"
import TagLine from "./TagLine"
import "./blocks.css"

/*
 * A project page, built like the admitted ID portfolios: images carry it, very little text.
 *   opener (number, title, 2–3 sentences, tag line, year) → lead image → main images →
 *   "Process" + process images → Tested + What I learned → small facts → next project.
 * Section texts (idea.text, process.text, …) stay in the content files but aren't shown.
 */

export function Paragraphs({ texts }: { texts: string[] }) {
    return (
        <>
            {texts.map((text, i) => (
                <p key={i} className={isTodo(text) ? "todo" : undefined}>
                    <RichText text={text} />
                </p>
            ))}
        </>
    )
}

const live = (m: Media) => m.type !== "slot" || import.meta.env.DEV
const isReal = (m: Media) => m.type !== "slot"
const srcOf = (m: Media) => ("src" in m ? m.src : m.type === "compare" ? m.before.src : undefined)

// videos, apps, comparisons and labelled screenshots always get the full width
const WIDE = new Set(["video", "youtube", "embed", "compare", "annotated", "audio"])
const isWide = (m: Media) => WIDE.has(m.type) || (m.type === "slot" && (m.kind ?? "image") !== "image")

type Row = { kind: "full" | "pair" | "note"; items: Media[] }

/**
 * A small set of layouts, rotated so a page never looks like a template:
 * full width, two side by side, one big + one small with a note. Wide media is always full.
 * seed = the project's position, so each project starts with a different layout.
 */
function rows(items: Media[], seed: number): Row[] {
    const cycle = ["full", "pair", "note"] as const
    const out: Row[] = []
    let c = seed
    for (let i = 0; i < items.length; ) {
        const m = items[i]
        if (isWide(m)) {
            out.push({ kind: "full", items: [m] })
            i++
            continue
        }
        const partner = items[i + 1] && !isWide(items[i + 1]) ? items[i + 1] : undefined
        let kind: Row["kind"] = cycle[c++ % cycle.length]
        if (kind !== "full" && !partner) kind = "full"
        if (kind === "full") {
            out.push({ kind, items: [m] })
            i++
        } else {
            out.push({ kind, items: [m, partner!] })
            i += 2
        }
    }
    return out
}

function Flow({ items, seed }: { items: Media[]; seed: number }) {
    const { tx } = useLang()
    return (
        <>
            {rows(items, seed).map((r, i) => {
                if (r.kind !== "note") {
                    return (
                        <div key={i} className={`pj-row pj-${r.kind}`}>
                            {r.items.map((m, j) => (
                                <MediaItem key={j} item={m} />
                            ))}
                        </div>
                    )
                }
                // one big picture, and a small one with its caption as a note next to it
                const [big, small] = r.items
                const note = small.caption ? tx(small.caption) : ""
                return (
                    <div key={i} className="pj-row pj-note">
                        <MediaItem item={big} />
                        <div className="pj-note-side">
                            <MediaItem item={small} hideCaption />
                            {isVisible(note) && (
                                <p className={`pj-note-text${isTodo(note) ? " todo" : ""}`}>
                                    <RichText text={note} />
                                </p>
                            )}
                        </div>
                    </div>
                )
            })}
        </>
    )
}

/** The first real picture or video: the hero, else the first main picture, else the thumbnail. */
function leadOf(project: Project, main: Media[]): Media | undefined {
    if (project.hero) return project.hero
    const first = main.find((m) => isReal(m) && (m.type === "image" || m.type === "video"))
    if (first) return first
    return project.thumbnail ? { type: "image", ...project.thumbnail } : undefined
}

/** Testing rounds as short lines: who → what happened → what I changed. Their pictures go to Process. */
function roundMedia(rounds: TestRound[] = [], before: string, after: string): Media[] {
    return rounds.flatMap((r) => [
        ...(r.before && r.after ? [{ type: "compare", before: r.before, after: r.after, beforeLabel: before, afterLabel: after } as Media] : []),
        ...(r.media ?? []),
    ])
}

function firstQuote(project: Project) {
    return [project.idea, project.process, project.prototype, project.outcome].find((s) => s?.quote)?.quote
}

const texts = (s: Section | undefined, tx: (v: Localized) => string) => (s?.text ?? []).map(tx).filter(isVisible)

export default function ProjectPage({ id }: { id: string }) {
    const { t, tx } = useLang()
    const index = projects.findIndex((p) => p.id === id)
    const project = projects[index]

    useEffect(() => {
        const name = project ? tx(project.title) : t("notFound")
        document.title = `${name} · Tristan Evans`
    }, [project, tx, t])

    if (!project) {
        return (
            <main id="main" tabIndex={-1} className="container project-page">
                <a className="back-link" href="#work">
                    ← {t("allWork")}
                </a>
                <h1 className="pj-title">{t("notFound")}</h1>
            </main>
        )
    }

    const num = pad(index + 1)
    const prev = projects[(index - 1 + projects.length) % projects.length]
    const next = projects[(index + 1) % projects.length]

    // the finished thing first, then where it came from
    const mainAll = [project.prototype, project.outcome, project.idea].flatMap((s) => s?.media ?? [])
    const lead = leadOf(project, mainAll)
    const leadSrc = lead && srcOf(lead)
    const notLead = (m: Media) => m !== lead && (!leadSrc || srcOf(m) !== leadSrc)
    const main = mainAll.filter(live).filter(notLead)
    const process = [
        ...[project.research, project.process].flatMap((s) => s?.media ?? []),
        ...(project.testing?.media ?? []),
        ...roundMedia(project.testing?.rounds, t("before"), t("after")),
    ]
        .filter(live)
        .filter(notLead)
    const explore = project.process?.explore ?? project.idea?.explore ?? project.outcome?.explore
    const quote = firstQuote(project)

    // opener text
    const intro = tx(project.intro ?? project.summary)
    const thread = project.thread ? tx(project.thread) : ""

    // tested + learned: the one place with more text
    const testTexts = texts(project.testing, tx)
    const rounds = (project.testing?.rounds ?? [])
        .map((r) => [r.who, r.did, r.changed].map(tx))
        .filter((parts) => parts.some(isVisible))
    const showTested = testTexts.length > 0 || rounds.length > 0
    const learned = texts(project.reflection, tx)

    // small facts at the end
    const tools = project.tools?.filter(isVisible).join(", ") ?? ""
    const facts = (
        [
            ["pjTime", project.timeSpan ? tx(project.timeSpan) : "TODO: time span"],
            ["pjRole", project.role ? tx(project.role) : "TODO: your role"],
            ["pjTools", tools || "TODO: tools"],
            ["pjTeam", project.team ? tx(project.team) : ""],
        ] as const
    ).filter(([, v]) => isVisible(v))

    // Drawings: series instead of a main image sequence
    const series = (project.series ?? []).filter((s) => import.meta.env.DEV || s.pieces.some((p) => !("slot" in p)))

    return (
        <main id="main" tabIndex={-1} className={`container project-page pj${project.tint ? ` tint-${project.tint}` : ""}`}>
            <a className="back-link" href="#work">
                ← {t("allWork")}
            </a>

            <header className="pj-opener">
                <p className="pj-num" aria-hidden="true">
                    {num}
                </p>
                <h1 className="pj-title">
                    {tx(project.title)}
                    {/* the only hand-drawn mark on a project page */}
                    <Mark name="star" className="mark-title" />
                </h1>
                <p className={`pj-intro${isTodo(intro) ? " todo" : ""}`}>
                    <RichText text={intro} />
                </p>
                {isVisible(thread) && <p className={`pj-thread${isTodo(thread) ? " todo" : ""}`}>{thread}</p>}
                <p className="pj-tags">
                    <TagLine project={project} />
                </p>
                {project.links && project.links.length > 0 && (
                    <div className="actions pj-links">
                        {project.links.map((l, i) => (
                            <a className={`btn ${i === 0 ? "btn-primary" : "btn-ghost"}`} key={l.url} href={l.url} target="_blank" rel="noreferrer">
                                {tx(l.label)} ↗
                            </a>
                        ))}
                    </div>
                )}
            </header>

            {lead ? (
                <div className="pj-lead">
                    <MediaItem item={lead} />
                </div>
            ) : (
                import.meta.env.DEV && (
                    <div className="ed-lead-todo">
                        <span>TODO: lead image (set `hero` or `thumbnail`)</span>
                    </div>
                )
            )}

            {main.length > 0 && (
                <div className="pj-flow">
                    <Flow items={main} seed={index} />
                </div>
            )}

            {quote && (
                <blockquote className="pj-quote">
                    <p>{tx(quote.text)}</p>
                    {quote.note && <p className="pj-quote-note">{tx(quote.note)}</p>}
                </blockquote>
            )}

            {series.map((s, i) => {
                const lines = (Array.isArray(s.intro) ? s.intro : s.intro ? [s.intro] : []).map(tx).filter(isVisible)
                const credit = s.credit ? tx(s.credit) : ""
                const pieces = s.pieces.filter((p) => "slot" in p || p.src !== leadSrc)
                return (
                    <section key={i} className="pj-series" aria-labelledby={`series-${i}`}>
                        <h2 id={`series-${i}`} className="pj-divider">
                            {tx(s.title)}
                        </h2>
                        {s.subtitle && <p className="pj-series-sub">{tx(s.subtitle)}</p>}
                        {lines.length > 0 && (
                            <div className="pj-series-intro">
                                <Paragraphs texts={lines} />
                            </div>
                        )}
                        <SeriesGrid pieces={pieces} />
                        {isVisible(credit) && <p className={`ed-credit${isTodo(credit) ? " todo" : ""}`}>{credit}</p>}
                    </section>
                )
            })}

            {(process.length > 0 || explore) && (
                <section className="pj-process" aria-labelledby="pj-process">
                    <h2 id="pj-process" className="pj-divider">
                        {t("pjProcess")}
                    </h2>
                    <Flow items={process} seed={index + 1} />
                    {explore && <Explorer data={explore} />}
                </section>
            )}

            {(showTested || learned.length > 0 || import.meta.env.DEV) && (
                <section className="pj-notes">
                    {showTested ? (
                        <div>
                            <h2>{t("pjTested")}</h2>
                            <Paragraphs texts={testTexts} />
                            {rounds.length > 0 && (
                                <ul className="pj-rounds">
                                    {rounds.map((parts, i) => (
                                        <li key={i}>
                                            {parts.filter(isVisible).map((p, j) => (
                                                <span key={j} className={isTodo(p) ? "todo" : undefined}>
                                                    {j > 0 && <span aria-hidden="true"> → </span>}
                                                    {p}
                                                </span>
                                            ))}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ) : (
                        import.meta.env.DEV && (
                            <div>
                                <h2>{t("pjTested")}</h2>
                                <p className="todo">TODO: a test round as one line: who → what happened → what I changed</p>
                            </div>
                        )
                    )}
                    {learned.length > 0 ? (
                        <div>
                            <h2>{t("section_reflection")}</h2>
                            <Paragraphs texts={learned} />
                        </div>
                    ) : (
                        import.meta.env.DEV && (
                            <div>
                                <h2>{t("section_reflection")}</h2>
                                <p className="todo">TODO: what I learned, 2–3 sentences</p>
                            </div>
                        )
                    )}
                </section>
            )}

            {facts.length > 0 && (
                <p className="pj-facts">
                    {facts.map(([key, value], i) => (
                        <span key={key} className={isTodo(value) ? "todo" : undefined}>
                            {i > 0 && <span aria-hidden="true"> · </span>}
                            {t(key)}: {value}
                        </span>
                    ))}
                </p>
            )}

            {projects.length > 1 && (
                <ProjectFooter
                    prev={prev}
                    next={next}
                    prevNum={pad(((index - 1 + projects.length) % projects.length) + 1)}
                    nextNum={pad(((index + 1) % projects.length) + 1)}
                />
            )}
        </main>
    )
}
