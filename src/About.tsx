import { useEffect } from "react"
import { useLang } from "./i18n"
import RichText from "./RichText"
import { skillGroups } from "./skills"
import Portrait from "./Portrait"
import CcdCamera from "./CcdCamera"
import Contact from "./Contact"
import { isTodo, isVisible } from "./content/todo"
import "./visuals.css"

// Put the PDF in public/ and write its path here, e.g. "/cv-tristan-evans.pdf". The link appears by itself.
const CV_FILE: string = ""

/** One text block with its title. Hidden on the live site while the text is still a TODO. */
function Block({ title, text }: { title: string; text: string }) {
    if (!isVisible(text)) return null
    return (
        <section className="about-block">
            <h2>{title}</h2>
            <p className={isTodo(text) ? "todo" : undefined}>
                <RichText text={text} />
            </p>
        </section>
    )
}

export default function About() {
    const { t, tx } = useLang()

    useEffect(() => {
        document.title = `${t("navAbout")} · Tristan Evans`
        window.scrollTo(0, 0)
    }, [t])

    return (
        <main id="main" tabIndex={-1}>
            <div className="container about-page">
                <h1 className="project-title">{t("aboutTitle")}</h1>
                <div className="about-layout with-visual">
                    <div className="about-main">
                        {[t("heroLead"), t("aboutText"), t("aboutWhy")].filter(isVisible).map((text) => (
                            <p key={text} className={`about-text${isTodo(text) ? " todo" : ""}`}>
                                <RichText text={text} />
                            </p>
                        ))}
                        {CV_FILE ? (
                            <a className="btn btn-ghost" href={CV_FILE} target="_blank" rel="noreferrer">
                                {t("cvLink")}
                            </a>
                        ) : (
                            isVisible(t("cvTodo")) && <p className="todo">{t("cvTodo")}</p>
                        )}
                    </div>
                    <div className="about-visual">
                        <Portrait />
                        <CcdCamera />
                    </div>
                </div>
                <section className="about-block">
                    <h2>{t("skillsTitle")}</h2>
                    <dl className="skills-compact">
                        {skillGroups.map((g, i) => (
                            <div key={i} className={g.learning ? "learning" : undefined}>
                                <dt>{tx(g.title)}</dt>
                                <dd>{g.items.map(tx).join(" · ")}</dd>
                            </div>
                        ))}
                    </dl>
                    <a className="more-link" href="https://github.com/InsightfulGuy" target="_blank" rel="noreferrer">
                        {t("githubLink")}
                    </a>
                </section>
                <Block title={t("languagesTitle")} text={t("languagesText")} />
                <Block title={t("aiTitle")} text={t("aiText")} />
            </div>
            <Contact />
        </main>
    )
}
