import { useEffect, useState, type SyntheticEvent } from "react"
import type { Image, Project, Section } from "./content/types"
import { projects } from "./content"
import { useLang, type Localized } from "./i18n"
import { MediaList } from "./Media"
import Gallery from "./Gallery"
import RichText from "./RichText"
import { workHref } from "./router"
import Signals from "./Signals"
import { isCalm } from "./calm"
import { readingMinutes } from "./readingTime"
import { isTodo, isVisible } from "./content/todo"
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

type SectionId = "idea" | "research" | "process" | "outcome" | "testing" | "reflection"
const SECTION_IDS: SectionId[] = ["idea", "research", "process", "outcome", "testing", "reflection"]

function visibleTexts(section: Section | undefined, tx: (v: Localized) => string) {
    return (section?.text ?? [])
        .map(tx)
        .filter(isVisible)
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
        const smooth = !isCalm() && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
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

/** The short version of the project. Empty and TODO fields are left out on the live site. */
function AtAGlance({ project }: { project: Project }) {
    const { t, tx } = useLang()
    const tools = project.tools?.filter(isVisible).join(", ")
    const rows = [
        ["glanceQuestion", project.question],
        ["glanceMade", project.summary],
        ["glanceFor", project.forWhom],
        ["glanceTested", project.testedWith],
        ["glanceTools", tools],
        ["glanceTime", project.timeSpan],
    ] as const
    const visible = rows.flatMap(([key, value]) => {
        const text = value ? tx(value) : ""
        return isVisible(text) ? [{ key, text }] : []
    })
    if (!visible.length) return null

    return (
        <section className="glance" aria-labelledby="glance-title">
            <h2 id="glance-title">{t("glanceTitle")}</h2>
            <dl>
                {visible.map(({ key, text }) => (
                    <div key={key} className={key}>
                        <dt>{t(key)}</dt>
                        <dd className={isTodo(text) ? "todo" : undefined}>
                            <RichText text={text} />
                        </dd>
                    </div>
                ))}
            </dl>
        </section>
    )
}

/** Colour of the image's top-left pixel, so a square cover can blend into the banner. */
function cornerColour(img: HTMLImageElement) {
    try {
        const canvas = document.createElement("canvas")
        canvas.width = canvas.height = 1
        const ctx = canvas.getContext("2d")
        if (!ctx) return undefined
        ctx.drawImage(img, 0, 0, 1, 1, 0, 0, 1, 1)
        const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data
        return a > 0 ? `rgb(${r} ${g} ${b})` : undefined
    } catch {
        return undefined // e.g. an image from another site
    }
}

/**
 * The project's cover as a full-width banner. Wide covers fill it; square ones (like an
 * app icon) sit whole in the middle, on their own background colour.
 */
function Banner({ image, position }: { image: Image; position?: string }) {
    const { tx } = useLang()
    const wide = image.width && image.height ? image.width / image.height >= 1.5 : true
    const [fill, setFill] = useState<string>()
    const onLoad = (e: SyntheticEvent<HTMLImageElement>) => {
        if (!wide) setFill(cornerColour(e.currentTarget))
    }
    return (
        <div className={`project-banner${wide ? "" : " is-contained"}`} style={{ backgroundColor: fill }}>
            <img
                onLoad={onLoad}
                style={{ objectPosition: wide ? position : undefined }}
                className="banner-img"
                src={image.src}
                alt={tx(image.alt)}
                width={image.width}
                height={image.height}
                loading="eager"
                decoding="async"
            />
        </div>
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
    const minutes = readingMinutes(project, tx)
    const kicker = (
        <p className="kicker">
            {String(index + 1).padStart(2, "0")} · {tx(project.type)}
        </p>
    )

    return (
        <main id="main" tabIndex={-1} className={`container project-page page-${project.id}`}>
            <a className="back-link" href="#work">
                ← {t("allWork")}
            </a>

            {project.thumbnail && <Banner image={project.thumbnail} position={project.bannerPosition} />}

            <header className={`project-header${project.thumbnail ? " has-banner" : ""}`}>
                {kicker}
                <h1 className="project-title caption-title">{tx(project.title)}</h1>
                <dl className="project-meta">
                    {project.year && (
                        <div>
                            <dt>{t("year")}</dt>
                            <dd>{project.year}</dd>
                        </div>
                    )}
                    {project.role && isVisible(tx(project.role)) && (
                        <div>
                            <dt>{t("role")}</dt>
                            <dd>{tx(project.role)}</dd>
                        </div>
                    )}
                    {!project.draft && (
                        <div>
                            <dt>{t("readingTime")}</dt>
                            <dd>{t("readingMinutes").replace("{n}", String(minutes))}</dd>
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
                <Signals signals={project.signals} />
                <SectionJump project={project} />
            </header>

            <AtAGlance project={project} />

            <ProjectSection id="idea" section={project.idea} />
            <ProjectSection id="research" section={project.research} />

            {project.layout === "gallery" && project.gallery && project.gallery.length > 0 && (
                <section className="project-section" aria-labelledby="sec-gallery">
                    <h2 id="sec-gallery">{t("galleryTitle")}</h2>
                    <Gallery images={project.gallery} />
                </section>
            )}

            <ProjectSection id="process" section={project.process} />
            <ProjectSection id="outcome" section={project.outcome} />
            <ProjectSection id="testing" section={project.testing} />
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