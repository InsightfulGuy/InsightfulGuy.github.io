import { useEffect } from "react"
import type { Project, Section } from "./content/types"
import { projects } from "./content"
import { useLang, type Localized } from "./i18n"
import { MediaList } from "./Media"
import Gallery from "./Gallery"
import RichText from "./RichText"
import { workHref } from "./router"
import { Explorer, Points, Quote } from "./Blocks"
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
    return <span className="status">{t("statusWip")}</span>
}

type SectionId = "idea" | "process" | "outcome" | "people" | "reflection"
const SECTION_IDS: SectionId[] = ["idea", "process", "outcome", "people", "reflection"]

const isTodo = (text: string) => text.trimStart().startsWith("TODO")

function visibleTexts(section: Section | undefined, tx: (v: Localized) => string) {
    return (section?.text ?? [])
        .map(tx)
        .filter((s) => s.trim() !== "")
        .filter((s) => import.meta.env.DEV || !isTodo(s))
}

function hasContent(section: Section | undefined, texts: string[]) {
    return texts.length > 0 || !!section?.media?.length || !!section?.quote || !!section?.points || !!section?.explore
}

function ProjectSection({ id, section }: { id: SectionId; section?: Section }) {
    const { t, tx } = useLang()
    const titleKey = `section_${id}` as const
    const texts = visibleTexts(section, tx)

    if (!section || !hasContent(section, texts)) return null

    return (
        <section className="project-section" aria-labelledby={`sec-${id}`}>
            <h2 id={`sec-${id}`} tabIndex={-1}>
                {t(titleKey)}
            </h2>
            <div className="prose">
                {texts.map((text, i) => (
                    <p key={i} className={isTodo(text) ? "todo" : undefined}>
                        <RichText text={text} />
                    </p>
                ))}
            </div>
            {section.quote && <Quote quote={section.quote} />}
            {section.points && <Points points={section.points} />}
            {section.explore && <Explorer data={section.explore} />}
            <MediaList items={section.media} />
        </section>
    )
}

/** Buttons to jump to a section. Buttons, not #links, because the hash is the router. */
function SectionJump({ project }: { project: Project }) {
    const { t, tx } = useLang()
    const ids = SECTION_IDS.filter((id) => hasContent(project[id], visibleTexts(project[id], tx)))
    if (ids.length < 3) return null

    const jump = (id: SectionId) => {
        const heading = document.getElementById(`sec-${id}`)
        if (!heading) return
        const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        heading.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" })
        heading.focus({ preventScroll: true })
    }

    return (
        <nav className="section-jump" aria-label={t("onThisPage")}>
            <span className="section-jump-label">{t("onThisPage")}</span>
            {ids.map((id) => (
                <button key={id} type="button" onClick={() => jump(id)}>
                    {t(`section_${id}`)}
                </button>
            ))}
        </nav>
    )
}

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
                <h1 className="project-title">{t("notFound")}</h1>
            </main>
        )
    }

    const prev = projects[(index - 1 + projects.length) % projects.length]
    const next = projects[(index + 1) % projects.length]
    const summary = tx(project.summary)

    return (
        <main id="main" tabIndex={-1} className="container project-page">
            <a className="back-link" href="#work">
                ← {t("allWork")}
            </a>

            <header className="project-header">
                <p className="kicker">
                    {String(index + 1).padStart(2, "0")} · {tx(project.type)}
                </p>
                <h1 className="project-title">{tx(project.title)}</h1>
                {summary && <p className="lead">{summary}</p>}
                <dl className="project-meta">
                    {project.year && (
                        <div>
                            <dt>{t("year")}</dt>
                            <dd>{project.year}</dd>
                        </div>
                    )}
                    {project.role && (
                        <div>
                            <dt>{t("role")}</dt>
                            <dd>{tx(project.role)}</dd>
                        </div>
                    )}
                </dl>

                <div className="project-tags">
                    <StatusLabel status={project.status} />
                    {project.tags?.map((tag, i) => (
                        <span className="tag" key={i}>
                            {tx(tag)}
                        </span>
                    ))}
                </div>

                {project.links && project.links.length > 0 && (
                    <div className="actions">
                        {project.links.map((l) => (
                            <a className="btn btn-ghost" key={l.url} href={l.url} target="_blank" rel="noreferrer">
                                {tx(l.label)} ↗
                            </a>
                        ))}
                    </div>
                )}
                <SectionJump project={project} />
            </header>

            <ProjectSection id="idea" section={project.idea} />

            {project.layout === "gallery" && project.gallery && project.gallery.length > 0 && (
                <section className="project-section" aria-label={tx(project.title)}>
                    <Gallery images={project.gallery} />
                </section>
            )}

            <ProjectSection id="process" section={project.process} />
            <ProjectSection id="outcome" section={project.outcome} />
            <ProjectSection id="people" section={project.people} />
            <ProjectSection id="reflection" section={project.reflection} />

            {projects.length > 1 && (
                <nav className="project-nav" aria-label={t("moreWork")}>
                    <a href={workHref(prev.id)} rel="prev">
                        <span>← {t("previous")}</span>
                        <strong>{tx(prev.title)}</strong>
                    </a>
                    <a href={workHref(next.id)} rel="next">
                        <span>{t("next")} →</span>
                        <strong>{tx(next.title)}</strong>
                    </a>
                </nav>
            )}
        </main>
    )
}