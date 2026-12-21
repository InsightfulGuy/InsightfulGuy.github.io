import { useEffect } from "react"
import { projects } from "./content"
import { useLang } from "./i18n"
import RichText from "./RichText"
import { StatusLabel } from "./ProjectPage"
import { workHref } from "./router"
import Hero, { ArrowIcon } from "./Hero"
import HowIWork from "./HowIWork"
import Signals from "./Signals"
import Contact from "./Contact"
import { isVisible } from "./content/todo"
import "./visuals.css"

/** The table of contents: every work is one row with the same layout. */
function WorkList() {
    const { t, tx } = useLang()
    return (
        <ol className="work-list">
            {projects.map((p, i) => (
                <li key={p.id}>
                    <a className="work-row" href={workHref(p.id)}>
                        <span className="work-num" aria-hidden="true">
                            {String(i + 1).padStart(2, "0")}
                        </span>
                        <div className="work-pic">
                            {/* Decorative here: the title already names the link. */}
                            {p.thumbnail ? (
                                <img
                                    src={p.thumbnail.src}
                                    alt=""
                                    width={p.thumbnail.width}
                                    height={p.thumbnail.height}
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
                            <p className="work-type">{tx(p.type)}</p>
                            {p.year && <p className="work-year">{p.year}</p>}
                            <Signals signals={p.signals} />
                            <StatusLabel status={p.status} />
                            {p.draft && <span className="status draft">{t("draft")}</span>}
                        </div>
                    </a>
                </li>
            ))}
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

            <HowIWork />

            <section className="section container band band-olive" id="about" aria-labelledby="about-title">
                <h2 id="about-title" className="caption-title">
                    {t("aboutTitle")}
                </h2>
                <div className="teaser">
                    <div>
                        <p className="about-text">
                            <RichText text={t("aboutText")} />
                        </p>
                        <a className="btn btn-ghost" href="#/about">
                            {t("aboutMore")} <ArrowIcon />
                        </a>
                    </div>
                    <div className="teaser-art">
                        <img className="about-book" src="/scrap/sketchbook.webp" alt="" width={949} height={697} loading="lazy" decoding="async" />
                    </div>
                </div>
            </section>

            <Contact />
        </main>
    )
}