import { useEffect, useRef, useState, type ReactNode } from "react"
import type { GalleryImage, Media, PieceSlot, Project, Section, Series, TestRound } from "./content/types"
import { useLang, type Localized } from "./i18n"
import RichText from "./RichText"
import { MediaItem, SlotBox } from "./Media"
import Mark from "./Mark"
import Zoom from "./Zoom"
import { workHref } from "./router"
import { ArrowIcon } from "./Hero"
import { isCalm } from "./calm"
import { isTodo, isVisible } from "./content/todo"

/*
 * The building blocks of a project page. Each project reads like a printed booklet:
 * an opener, then full-width "pages", each with a number like 01.2.
 * Styles: editorial.css.
 */

export const pad = (n: number) => String(n).padStart(2, "0")

/** Paragraphs of a page. TODO lines only show in `npm run dev`. */
export function TextPage({ texts, className = "" }: { texts: string[]; className?: string }) {
    if (!texts.length) return null
    return (
        <div className={`ed-text ${className}`}>
            {texts.map((text, i) => (
                <p key={i} className={isTodo(text) ? "todo" : undefined}>
                    <RichText text={text} />
                </p>
            ))}
        </div>
    )
}

/** "01.2  Process" above a page. The id is what "On this page" jumps to. */
export function SectionTitle({ id, num, title }: { id: string; num: string; title: string }) {
    return (
        <h2 id={id} className="ed-section-title" tabIndex={-1}>
            <span className="ed-section-num">{num}</span>
            <span>{title}</span>
        </h2>
    )
}

/** One full-width page of the booklet. data-rh is what the running header shows. */
export function EdPage({ label, className = "", children }: { label?: string; className?: string; children: ReactNode }) {
    return (
        <section className={`ed-page ${className}`} data-rh={label}>
            {children}
        </section>
    )
}

/**
 * Pictures in a row: one is shown full width, two side by side, three or more as a grid.
 * Every picture has a caption (a missing one shows as a TODO in dev).
 */
export function ImagePage({ items }: { items: Media[] }) {
    const layout = items.length === 1 ? "full" : items.length === 2 ? "pair" : "grid"
    return (
        <div className={`ed-images is-${layout}`}>
            {items.map((m, i) => (
                <MediaItem key={i} item={m} />
            ))}
        </div>
    )
}

/** Splits media into image runs (pair/grid) and single pieces (videos, apps, comparisons).
 *  Slots for images count as images in dev; on the live site slots are left out. */
export function groupMedia(items: Media[] = []) {
    const groups: Media[][] = []
    const imageLike = (m: Media) => m.type === "image" || (m.type === "slot" && (m.kind ?? "image") === "image")
    for (const m of items) {
        if (m.type === "slot" && !import.meta.env.DEV) continue
        const last = groups[groups.length - 1]
        if (imageLike(m) && last && imageLike(last[0])) last.push(m)
        else groups.push([m])
    }
    return groups
}

/** The facts on the left of the opener. Empty and TODO fields are hidden on the live site. */
function FactBox({ project }: { project: Project }) {
    const { t, tx } = useLang()
    const tools = project.tools?.filter(isVisible).join(", ")
    // the question has its own line under the title, so it's not repeated here
    const rows = [
        // TODO defaults only show in dev, so you see what's missing
        ["factPurpose", project.purpose ?? "TODO: what is it for, in a few words?"],
        ["factDuration", project.timeSpan ?? "TODO: how long, e.g. January to March 2026"],
        ["factDate", project.year ?? "TODO: year"],
        ["factContext", project.context ?? "TODO: context: school (TBZ), free time or apprenticeship?"],
        ["factRole", project.role ?? "TODO: what did you do?"],
        ["factTeam", project.team ?? "TODO: solo or team?"],
        ["factTools", tools || "TODO: tools"],
        ["factTested", project.testedWith ?? "TODO: who tested it? e.g. P1, P2, 3 classmates"],
    ] as const
    const visible = rows.flatMap(([key, value]) => {
        const text = value ? tx(value) : ""
        return isVisible(text) ? [{ key, text }] : []
    })
    if (!visible.length) return null
    return (
        <dl className="ed-facts" aria-label={t("factsLabel")}>
            {visible.map(({ key, text }) => (
                <div key={key}>
                    <dt>{t(key)}</dt>
                    <dd className={isTodo(text) ? "todo" : undefined}>
                        <RichText text={text} />
                    </dd>
                </div>
            ))}
        </dl>
    )
}

/** Number, thick rule, big title, the question, the lead image. Then facts on the left, one paragraph on the right. */
export function ProjectOpener({
    project,
    num,
    meta,
    lead,
    children,
}: {
    project: Project
    num: string
    meta?: ReactNode
    /** The lead image, between the title and the fact box, so it's on the first screen. */
    lead?: ReactNode
    children?: ReactNode
}) {
    const { tx } = useLang()
    const question = project.question ? tx(project.question) : "TODO: the one-line question this project asks"
    const thread = project.thread ? tx(project.thread) : ""
    return (
        <header className="ed-opener" data-rh={tx(project.title)}>
            <p className="ed-bignum" aria-hidden="true">
                {num}
            </p>
            <hr className="ed-rule" />
            <p className="ed-type">{tx(project.type)}</p>
            {/* the star is the only hand-drawn mark on a project page */}
            <h1 className="ed-title">
                {tx(project.title)}
                <Mark name="star" className="mark-title" />
            </h1>
            {isVisible(question) && <p className={`ed-question${isTodo(question) ? " todo" : ""}`}>{question}</p>}
            {import.meta.env.DEV && project.todo && <p className="todo">{project.todo}</p>}
            {/* how image, sound and interaction meet here: one quiet line, only if filled */}
            {isVisible(thread) && (
                <p className={`ed-thread${isTodo(thread) ? " todo" : ""}`}>
                    {thread}
                </p>
            )}
            {meta}
            {lead && <div className="ed-opener-lead">{lead}</div>}
            <div className="ed-opener-cols">
                <FactBox project={project} />
                <div className="ed-opener-text">
                    <p className="ed-lead">
                        <RichText text={tx(project.summary)} />
                    </p>
                    {project.links && project.links.length > 0 && (
                        <div className="actions">
                            {project.links.map((l, i) => (
                                <a className={`btn ${i === 0 ? "btn-primary" : "btn-ghost"}`} key={l.url} href={l.url} target="_blank" rel="noreferrer">
                                    {tx(l.label)} ↗
                                </a>
                            ))}
                        </div>
                    )}
                    {children}
                </div>
            </div>
        </header>
    )
}

/** One test session: who, what they did, what I changed, and before/after if there is one. */
function Round({ round, n }: { round: TestRound; n: number }) {
    const { t, tx } = useLang()
    const rows = [
        ["testWho", round.who],
        ["testDid", round.did],
        ["testChanged", round.changed],
    ] as const
    return (
        <div className="ed-round">
            <p className="ed-round-num" aria-hidden="true">
                {pad(n)}
            </p>
            <dl>
                {rows.map(([key, value]) => {
                    const text = tx(value)
                    if (!isVisible(text)) return null
                    return (
                        <div key={key}>
                            <dt>{t(key)}</dt>
                            <dd className={isTodo(text) ? "todo" : undefined}>
                                <RichText text={text} />
                            </dd>
                        </div>
                    )
                })}
            </dl>
            {round.before && round.after && (
                <MediaItem
                    item={{ type: "compare", before: round.before, after: round.after, beforeLabel: t("before"), afterLabel: t("after"), caption: " " }}
                />
            )}
            {groupMedia(round.media).map((g, i) => (
                <ImagePage key={i} items={g} />
            ))}
        </div>
    )
}

/** What a dev sees on a Testing page without sessions: the shape to fill in. */
const EMPTY_ROUND: TestRound = {
    who: "TODO: who tested it? e.g. P1, or 3 friends",
    did: "TODO: what did they try, and what happened?",
    changed: "TODO: what did you change afterwards? Add a before/after.",
}

/** A round is only shown online once at least one of its fields is written. */
const isFilled = (r: TestRound, tx: (v: Localized) => string) => [r.who, r.did, r.changed].some((v) => isVisible(tx(v)))

/** Testing: photos or clips, who, what they did, what changed. */
export function TestingRounds({ section }: { section: Section }) {
    const { tx } = useLang()
    const written = (section.rounds ?? []).filter((r) => import.meta.env.DEV || isFilled(r, tx))
    const rounds = written.length ? written : import.meta.env.DEV ? [EMPTY_ROUND] : []
    if (!rounds.length) return null
    return (
        <div className="ed-rounds">
            {rounds.map((r, i) => (
                <Round key={i} round={r} n={i + 1} />
            ))}
        </div>
    )
}

/** Sketchbook pages at the end: loose, taped, every one with a caption. */
export function Sketchbook({ images }: { images: NonNullable<Project["gallery"]> }) {
    const { tx } = useLang()
    return (
        <ul className="ed-sketchbook">
            {images.map((img, i) => {
                const caption = img.caption ? tx(img.caption) : "TODO: add a caption"
                return (
                    <li key={img.src} className={`sketch sketch-${(i % 4) + 1}`}>
                        <figure>
                            <Zoom image={img} />
                            {isVisible(caption) && (
                                <figcaption className={isTodo(caption) ? "todo" : undefined}>
                                    <RichText text={caption} />
                                </figcaption>
                            )}
                        </figure>
                    </li>
                )
            })}
        </ul>
    )
}

/** One series on the Drawings page: 2 columns (1 on phones), a caption under each piece, click to enlarge. */
/**
 * "Sounds like" text on a piece. Mouse: shows on hover. Keyboard: on focus, Enter opens the image.
 * Touch: the first tap shows it, the second opens the image. Calm mode: always shown (CSS).
 */
function SoundsLike({ text, children }: { text: string; children: ReactNode }) {
    const { t } = useLang()
    const [shown, setShown] = useState(false)
    const touch = useRef(false)
    return (
        <div
            className={`sounds${shown ? " is-shown" : ""}`}
            onPointerDown={(e) => (touch.current = e.pointerType !== "mouse")}
            onKeyDown={() => (touch.current = false)}
            onClickCapture={(e) => {
                if (touch.current && !shown && !isCalm()) {
                    e.preventDefault()
                    e.stopPropagation()
                    setShown(true)
                }
            }}
        >
            {children}
            <p className={`sounds-like${isTodo(text) ? " todo" : ""}`}>
                <span className="sr-only">{t("soundsLike")}: </span>
                {text}
            </p>
        </div>
    )
}

/** A collage with its own title and text blocks: image on one side, text on the other. */
function FeaturePiece({ piece }: { piece: GalleryImage }) {
    const { tx } = useLang()
    const details = (piece.details ?? []).map((d) => ({ label: tx(d.label), text: tx(d.text) })).filter((d) => isVisible(d.text))
    return (
        <li className="ed-piece">
            <figure>
                <Zoom image={piece} />
            </figure>
            <div className="ed-piece-text">
                {piece.title && <h3 className="ed-piece-title">{tx(piece.title)}</h3>}
                <dl>
                    {details.map((d) => (
                        <div key={d.label} className={isTodo(d.text) ? "todo" : undefined}>
                            <dt>{d.label}</dt>
                            <dd>
                                <RichText text={d.text} />
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </li>
    )
}

export function SeriesGrid({ pieces }: { pieces: Series["pieces"] }) {
    const { tx } = useLang()
    const shown = pieces.filter((p) => !("slot" in p) || import.meta.env.DEV)
    if (!shown.length) return null
    // pieces with text blocks get the big layout, one per row
    const big = shown.some((p) => !("slot" in p) && (p.details?.length || p.title))
    return (
        <ul className={`ed-series${big ? " ed-series-big" : ""}`}>
            {shown.map((p: GalleryImage | PieceSlot, i) => {
                if (big && !("slot" in p)) return <FeaturePiece key={i} piece={p} />
                const caption = p.caption ? tx(p.caption) : "slot" in p ? "" : "TODO: add a caption"
                const sound = p.soundsLike ? tx(p.soundsLike) : ""
                const picture = "slot" in p ? <SlotBox label={tx(p.slot)} /> : <Zoom image={p} />
                return (
                    <li key={i}>
                        <figure>
                            {isVisible(sound) ? <SoundsLike text={sound}>{picture}</SoundsLike> : picture}
                            {isVisible(caption) && (
                                <figcaption className={isTodo(caption) ? "todo" : undefined}>
                                    <RichText text={caption} />
                                </figcaption>
                            )}
                        </figure>
                    </li>
                )
            })}
        </ul>
    )
}

/**
 * Thin line at the top while reading: name, project, and the page you're on.
 * It reads data-rh from the pages as they pass the top of the screen.
 */
export function RunningHeader({ project, num }: { project: Project; num: string }) {
    const { tx } = useLang()
    const [current, setCurrent] = useState("")

    useEffect(() => {
        let frame = 0
        const update = () => {
            frame = 0
            const line = (parseInt(getComputedStyle(document.documentElement).getPropertyValue("--topbar-h")) || 0) + 90
            let label = ""
            for (const el of document.querySelectorAll<HTMLElement>(".ed-page[data-rh]")) {
                if (el.getBoundingClientRect().top < line) label = el.dataset.rh ?? ""
                else break
            }
            setCurrent(label)
        }
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update)
        }
        update()
        window.addEventListener("scroll", onScroll, { passive: true })
        window.addEventListener("resize", onScroll)
        return () => {
            cancelAnimationFrame(frame)
            window.removeEventListener("scroll", onScroll)
            window.removeEventListener("resize", onScroll)
        }
    }, [project.id])

    return (
        <div className="ed-running" aria-hidden="true">
            <span>Tristan Evans</span>
            <span>
                {num} · {tx(project.title)}
            </span>
            <span className="ed-running-now">{current}</span>
        </div>
    )
}

/** Previous, back to the index, next. */
export function ProjectFooter({ prev, next, prevNum, nextNum }: { prev: Project; next: Project; prevNum: string; nextNum: string }) {
    const { t, tx } = useLang()
    return (
        <nav className="ed-footer" aria-label={t("moreWork")}>
            <a href={workHref(prev.id)} rel="prev">
                <span>← {t("previous")}</span>
                <strong>
                    {prevNum} {tx(prev.title)}
                </strong>
            </a>
            <a className="ed-footer-index" href="#work">
                {t("backToIndex")}
            </a>
            <a href={workHref(next.id)} rel="next">
                <span>
                    {t("next")} <ArrowIcon />
                </span>
                <strong>
                    {nextNum} {tx(next.title)}
                </strong>
            </a>
        </nav>
    )
}

/** "On this page": buttons, not #links, because the hash is the router. */
export function PageJump({ pages }: { pages: { id: string; num: string; title: string }[] }) {
    const { t } = useLang()
    if (pages.length < 3) return null
    const jump = (id: string) => {
        const heading = document.getElementById(id)
        if (!heading) return
        const smooth = !isCalm() && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        heading.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" })
        heading.focus({ preventScroll: true })
    }
    return (
        <nav className="section-jump ed-jump" aria-label={t("onThisPage")}>
            <span className="section-jump-label">{t("onThisPage")}</span>
            {pages.map((p) => (
                <button key={p.id} type="button" onClick={() => jump(p.id)}>
                    <span className="ed-jump-num">{p.num}</span> {p.title}
                </button>
            ))}
        </nav>
    )
}
