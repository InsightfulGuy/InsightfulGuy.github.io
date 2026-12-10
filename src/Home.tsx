import { useEffect, type CSSProperties } from "react"
import { projects } from "./content"
import { useLang } from "./i18n"
import RichText from "./RichText"
import { StatusLabel } from "./ProjectPage"
import { workHref } from "./router"
import { skillGroups } from "./skills"
import Hero, { ArrowIcon } from "./Hero"
import Portrait from "./Portrait"
import CcdCamera from "./CcdCamera"
import Scribble, { HandNumber } from "./Scribble"
import { HAND } from "./hand"
import "./visuals.css"

/** My scanned underline under a section title, a bit wider than the word. */
function Underline({ rotate = -1.5 }: { rotate?: number }) {
    return (
        <Scribble
            src={HAND.underline.src}
            size={HAND.underline.size}
            width="112%"
            height="0.3em"
            top="calc(100% + 2px)"
            left="-6%"
            rotate={rotate}
            mobileScale={1}
        />
    )
}

function WorkGrid() {
    const { t, tx } = useLang()
    return (
        <ol className="work-grid">
            {projects.map((p, i) => {
                const number = String(i + 1).padStart(2, "0")
                // pinned photos alternate their tilt, like on a wall
                const tilt = { "--tilt": i % 2 === 0 ? "-1.5deg" : "1.5deg" } as CSSProperties
                return (
                    <li key={p.id}>
                        <a className="work-card" href={workHref(p.id)}>
                            {p.thumbnail ? (
                                <div className="work-thumb pinned" style={tilt}>
                                    <div className="pin">
                                        {/* Decorative here: the card's title already names the link. */}
                                        <img
                                            src={p.thumbnail.src}
                                            alt=""
                                            width={p.thumbnail.width}
                                            height={p.thumbnail.height}
                                            loading={i < 2 ? "eager" : "lazy"}
                                            decoding="async"
                                        />
                                        <Scribble
                                            src={HAND.tape.src}
                                            size={HAND.tape.size}
                                            width="34%"
                                            top="-12px"
                                            left="33%"
                                            rotate={i % 2 === 0 ? -4 : 3}
                                            mobileScale={1}
                                        />
                                    </div>
                                </div>
                            ) : (
                                <div className="work-thumb">
                                    <HandNumber n={i + 1} />
                                </div>
                            )}
                            <div className="work-body">
                                <p className="card-type">
                                    {number} · {tx(p.type)}
                                </p>
                                <h3>{tx(p.title)}</h3>
                                <div className="work-foot">
                                    <StatusLabel status={p.status} />
                                    {p.draft && <span className="status draft">{t("draft")}</span>}
                                </div>
                            </div>
                        </a>
                    </li>
                )
            })}
        </ol>
    )
}

export default function Home({ anchor }: { anchor?: string }) {
    const { t, tx } = useLang()
    const designIntro = t("heroDesignIntro")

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
                <h2 id="work-title" className="hand-title">
                    {t("workTitle")}
                    <Underline rotate={-1.5} />
                </h2>
                <WorkGrid />
            </section>

            <section className="section container band band-olive" id="about" aria-labelledby="about-title">
                <h2 id="about-title" className="hand-title">
                    {t("aboutTitle")}
                    <Underline rotate={1.2} />
                </h2>
                <div className="about-layout with-visual">
                    <div className="about-main">
                        <p className="about-text">
                            <RichText text={t("aboutText")} />
                        </p>
                        <a
                            className="more-link"
                            href="https://github.com/InsightfulGuy"
                            target="_blank"
                            rel="noreferrer"
                        >
                            {t("githubLink")}
                        </a>
                    </div>
                    <div className="about-visual">
                        <Portrait />
                        <CcdCamera />
                    </div>
                    <dl className="skills-compact" aria-label={t("skillsTitle")}>
                        {skillGroups.map((g, i) => (
                            <div key={i} className={g.learning ? "learning" : undefined}>
                                <dt>{tx(g.title)}</dt>
                                <dd>{g.items.join(" · ")}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            <section className="section container contact band band-ink" id="contact" aria-labelledby="contact-title">
                <h2 id="contact-title" className="hand-title">
                    {t("contactTitle")}
                    <Underline rotate={-1} />
                </h2>
                <p>
                    <RichText text={t("contactText")} />
                </p>
                <a className="btn btn-primary" href="mailto:tristan.evans@bluewin.ch">
                    tristan.evans@bluewin.ch <ArrowIcon />
                </a>
                <div className="social">
                    <a href="https://www.linkedin.com/in/tristan-evans-862b84222" target="_blank" rel="noreferrer">
                        LinkedIn
                    </a>
                    <a href="https://github.com/InsightfulGuy" target="_blank" rel="noreferrer">
                        GitHub
                    </a>
                </div>
            </section>
        </main>
    )
}