import { useEffect } from "react"
import { projects } from "./content"
import type { Image, Project } from "./content/types"
import { useLang } from "./i18n"
import { workHref } from "./router"
import Hero from "./Hero"
import { ArrowIcon } from "./Hero"
import { isVisible } from "./content/todo"
import TagLine from "./TagLine"

/** The card picture: the thumbnail, or else the first real piece of the first series (Drawings). */
function cardImage(p: Project): Image | undefined {
    if (p.thumbnail) return p.thumbnail
    const first = p.series?.[0]?.pieces.find((x) => !("slot" in x))
    return first && !("slot" in first) ? first : undefined
}

/** The table of contents: every work is one row with the same layout. */
function WorkList() {
    const { t, tx } = useLang()
    return (
        <ol className="work-list">
            {projects.map((p, i) => {
                const pic = cardImage(p)
                return (
                    <li key={p.id}>
                        <a className="work-row" href={workHref(p.id)}>
                            <span className="work-num" aria-hidden="true">
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <div className="work-pic">
                                {/* Decorative here: the title already names the link. */}
                                {pic ? (
                                    <img
                                        src={pic.src}
                                        alt=""
                                        width={pic.width}
                                        height={pic.height}
                                        loading={i < 2 ? "eager" : "lazy"}
                                        decoding="async"
                                    />
                                ) : (
                                    // no picture yet: a paper card with number and type, never an empty box
                                    <span className="work-thumb-card">
                                        <b>{String(i + 1).padStart(2, "0")}</b>
                                        <span>{tx(p.type)}</span>
                                        {import.meta.env.DEV && <em>TODO: add thumbnail</em>}
                                    </span>
                                )}
                            </div>
                            <div className="work-info">
                                <h3>{tx(p.title)}</h3>
                                {p.question && isVisible(tx(p.question)) && <p className="work-question">{tx(p.question)}</p>}
                            </div>
                            <div className="work-facts">
                                {/* type · context · year, so the context is clear at a glance */}
                                <p className="work-type">
                                    <TagLine project={p} />
                                </p>
                                {p.draft && <span className="status draft">{t("draft")}</span>}
                            </div>
                        </a>
                    </li>
                )
            })}
        </ol>
    )
}

export default function Home({ anchor }: { anchor?: string }) {
    const { t } = useLang()

    useEffect(() => {
        document.title = t("pageTitle")
    }, [t])

    // Scroll to #work / #about / #contact, also when coming back from a project page.
    useEffect(() => {
        if (anchor) document.getElementById(anchor)?.scrollIntoView()
        else window.scrollTo(0, 0)
    }, [anchor])

    return (
        <main id="main" tabIndex={-1}>
            <Hero />

            <section className="section container" id="work" aria-labelledby="work-title">
                <h2 id="work-title" className="caption-title">
                    {t("contentsTitle")}
                </h2>
                <p className="work-sub">{t("workTitle")}</p>
                <WorkList />
            </section>

            {/* ends on me, not on a "say hi" call to action. "A bit about me" lives on its own page */}
            <p className="container home-end">
                <a className="more-link" href="#/about">
                    {t("homeEnd")} <ArrowIcon />
                </a>
            </p>
        </main>
    )
}