import { useEffect, type ReactNode } from "react"
import type { Media, Project, Section } from "./content/types"
import { projects } from "./content"
import { useLang, type Localized } from "./i18n"
import RichText from "./RichText"
import Signals from "./Signals"
import { readingMinutes } from "./readingTime"
import { isVisible } from "./content/todo"
import { Explorer, Points, Quote } from "./Blocks"
import {
    EdPage,
    groupMedia,
    ImagePage,
    pad,
    PageJump,
    ProjectFooter,
    ProjectOpener,
    RunningHeader,
    SectionTitle,
    Sketchbook,
    SeriesGrid,
    TestingRounds,
    TextPage,
} from "./Editorial"
import Mark from "./Mark"
import "./blocks.css"

export function Paragraphs({ texts }: { texts: string[] }) {
    return (
        <>
            {texts.map((text, i) => (
                <p key={i}>
                    <RichText text={text} />
                </p>
            ))}
        </>
    )
}

export function StatusLabel({ status }: { status: Project["status"] }) {
    const { t } = useLang()
    if (status !== "wip") return null
    return (
        <span className="status status-wip">
            {/* a little health bar, 3 of 5: halfway there */}
            <span className="hp" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
                <i />
            </span>
            {t("statusWip")}
        </span>
    )
}

function visibleTexts(section: Section | undefined, tx: (v: Localized) => string) {
    return (section?.text ?? []).map(tx).filter(isVisible)
}

// slots (pictures still to add) only count in dev
const shownMedia = (section?: Section) => (section?.media ?? []).filter((m) => m.type !== "slot" || import.meta.env.DEV)
const hasVisuals = (section?: Section) => shownMedia(section).length > 0 || !!section?.explore
const hasContent = (section: Section | undefined, texts: string[]) =>
    texts.length > 0 || hasVisuals(section) || !!section?.quote || !!section?.points || !!section?.rounds?.length

/** Pictures first (3+ in a row become a process strip), then text, quote, points, explorer. */
function SectionBody({ section, texts }: { section: Section; texts: string[] }) {
    return (
        <>
            <SectionMedia media={section.media} />
            <TextPage texts={texts} />
            {section.quote && <Quote quote={section.quote} />}
            {section.points && <Points points={section.points} />}
            {section.explore && <Explorer data={section.explore} />}
        </>
    )
}

function SectionMedia({ media }: { media?: Media[] }) {
    return (
        <>
            {groupMedia(media).map((g, i) => (
                <ImagePage key={i} items={g} />
            ))}
        </>
    )
}

/** Dev only: shows where a missing part of the pattern goes. Nothing on the live site. */
function DevTodo({ text }: { text: string }) {
    if (!import.meta.env.DEV) return null
    return <TextPage texts={[text]} />
}

/** Every image path used further down the page. */
function pageImages(project: Project) {
    const sections = [project.idea, project.research, project.process, project.prototype, project.outcome, project.testing, project.reflection]
    const srcs = new Set(project.gallery?.map((g) => g.src))
    for (const m of sections.flatMap((s) => s?.media ?? [])) {
        if (m.type === "image" || m.type === "annotated") srcs.add(m.src)
        if (m.type === "compare") [m.before.src, m.after.src].forEach((x) => srcs.add(x))
    }
    return srcs
}

/** The big picture right after the opener: the hero, or else the thumbnail if it isn't shown later anyway. */
function heroMedia(project: Project): Media | undefined {
    if (project.hero) return project.hero
    const img = project.thumbnail
    if (!img || pageImages(project).has(img.src)) return undefined
    return { type: "image", ...img, caption: "TODO: hero caption, or set `hero` with a bigger picture or a video" }
}

/** Dev only: an empty frame where the lead image goes. */
function LeadTodo() {
    if (!import.meta.env.DEV) return null
    return (
        <div className="ed-lead-todo">
            <span>TODO: lead image (set `hero` or `thumbnail`)</span>
        </div>
    )
}

type PageDef = { key: string; title: string; render: (id: string, num: string) => ReactNode }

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
                <h1 className="ed-title">{t("notFound")}</h1>
            </main>
        )
    }

    const num = pad(index + 1)
    const prev = projects[(index - 1 + projects.length) % projects.length]
    const next = projects[(index + 1) % projects.length]
    const minutes = readingMinutes(project, tx)

    // The idea sits open under the opener, unless it has pictures: then it gets its own page.
    const ideaTexts = visibleTexts(project.idea, tx)
    const ideaPage = hasVisuals(project.idea)
    const ideaInline = !ideaPage && project.idea && hasContent(project.idea, ideaTexts)

    // Fixed order, the same on every project: research → sketches & process → prototype → testing → outcome → reflection.
    // Empty pages are left out.
    const defs: PageDef[] = []
    const sectionPage = (key: "idea" | "research" | "process" | "prototype" | "outcome" | "reflection") => {
        const section = project[key]
        const texts = visibleTexts(section, tx)
        if (!section || !hasContent(section, texts)) return
        defs.push({
            key,
            title: t(`section_${key}`),
            render: (hid, n) => (
                <>
                    {key === "idea" && wave && <Mark name="wave" className="mark-divider" />}
                    <SectionTitle id={hid} num={n} title={t(`section_${key}`)} />
                    <SectionBody section={section} texts={texts} />
                </>
            ),
        })
    }
    // red-thread projects with sound get the hand-drawn wave above the idea
    const wave = !!project.thread && !project.series
    if (ideaPage) sectionPage("idea")
    sectionPage("research")
    sectionPage("process")
    // Drawings: one page per series (title, one sentence, grid); replaces the loose gallery
    if (project.series?.length) {
        project.series.forEach((s, i) => {
            // online, a series only shows up once it has at least one real piece
            if (!import.meta.env.DEV && s.pieces.every((p) => "slot" in p)) return
            const title = tx(s.title)
            const intro = s.intro ? tx(s.intro) : ""
            defs.push({
                key: `series-${i + 1}`,
                title,
                render: (hid, n) => (
                    <>
                        {s.sound && <Mark name="wave" className="mark-divider" />}
                        <SectionTitle id={hid} num={n} title={title} />
                        {isVisible(intro) && <TextPage texts={[intro]} />}
                        <SeriesGrid pieces={s.pieces} />
                    </>
                ),
            })
        })
    } else if (project.layout === "gallery" && project.gallery?.length) {
        const gallery = project.gallery
        defs.push({
            key: "sketchbook",
            title: t("sketchbookTitle"),
            render: (hid, n) => (
                <>
                    <SectionTitle id={hid} num={n} title={t("sketchbookTitle")} />
                    <TextPage texts={[t("sketchbookText")]} className="ed-text-small" />
                    <Sketchbook images={gallery} />
                </>
            ),
        })
    }
    sectionPage("prototype")
    {
        const section = project.testing
        const texts = visibleTexts(section, tx)
        // every project has a Testing page; in dev an empty one shows the shape to fill in
        if ((section && hasContent(section, texts)) || import.meta.env.DEV) {
            defs.push({
                key: "testing",
                title: t("section_testing"),
                render: (hid, n) => (
                    <>
                        <SectionTitle id={hid} num={n} title={t("section_testing")} />
                        <SectionMedia media={section?.media} />
                        <TextPage texts={texts} />
                        <TestingRounds section={section ?? {}} />
                    </>
                ),
            })
        }
    }
    sectionPage("outcome")
    sectionPage("reflection")
    // "What I learned" closes every project; in dev a missing one shows as a TODO
    if (import.meta.env.DEV && !defs.some((d) => d.key === "reflection")) {
        defs.push({
            key: "reflection",
            title: t("section_reflection"),
            render: (hid, n) => (
                <>
                    <SectionTitle id={hid} num={n} title={t("section_reflection")} />
                    <DevTodo text="TODO: what I learned. 2 to 4 sentences: what worked, what didn't, what I'd do differently." />
                </>
            ),
        })
    }

    // the opener is .1, the pages count on from .2
    const pages = defs.map((d, i) => ({ ...d, id: `sec-${d.key}`, num: `${num}.${i + 2}` }))
    const hero = heroMedia(project)

    const meta = (
        <div className="ed-meta">
            <StatusLabel status={project.status} />
            {project.tags?.map((tag, i) => (
                <span className="tag" key={i}>
                    {tx(tag)}
                </span>
            ))}
            {!project.draft && <span className="ed-reading">{t("readingTime")}: {t("readingMinutes").replace("{n}", String(minutes))}</span>}
            <Signals signals={project.signals} />
        </div>
    )

    return (
        <main id="main" tabIndex={-1} className={`container project-page ed-project page-${project.id}`}>
            <RunningHeader project={project} num={num} />
            <a className="back-link" href="#work">
                ← {t("allWork")}
            </a>

            <EdPage label={`${num}.1 ${tx(project.title)}`} className="ed-page-opener">
                <ProjectOpener project={project} num={num} meta={meta} lead={hero ? <ImagePage items={[hero]} /> : <LeadTodo />}>
                    <PageJump pages={pages.map(({ id, num, title }) => ({ id, num, title }))} />
                </ProjectOpener>

                {ideaInline && project.idea && (
                    <div className="ed-idea">
                        {wave && <Mark name="wave" className="mark-divider" />}
                        <h2 className="ed-idea-title">{t("section_idea")}</h2>
                        <SectionBody section={project.idea} texts={ideaTexts} />
                    </div>
                )}
            </EdPage>

            {pages.map((p) => (
                <EdPage key={p.key} label={`${p.num} ${p.title}`} className={`ed-page-${p.key}`}>
                    {p.render(p.id, p.num)}
                </EdPage>
            ))}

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
