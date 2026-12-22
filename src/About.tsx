import { useEffect } from "react"
import { useLang } from "./i18n"
import RichText from "./RichText"
import { skillGroups } from "./skills"
import Mark from "./Mark"
import Contact from "./Contact"
import { isTodo, isVisible } from "./content/todo"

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
                <h1 className="project-title">
                    {t("aboutTitle")}
                    <Mark name="star" className="mark-title" />
                </h1>
                {/* one screen: text, red thread, languages and CV on the left, skills on the right.
                    (The cut-out portrait and the CCD camera are no longer shown here.) */}
                <div className="about-layout">
                    <div className="about-main">
                        {[t("heroLead"), t("aboutText"), `${t("heroInterest")} ${t("heroNote")}`, t("aboutThread"), t("aboutWhy")].filter(isVisible).map((text) => (
                            <p key={text} className={`about-text${isTodo(text) ? " todo" : ""}`}>
                                <RichText text={text} />
                            </p>
                        ))}
                        <Block title={t("languagesTitle")} text={t("languagesText")} />
                        {CV_FILE ? (
                            <a className="btn btn-ghost" href={CV_FILE} target="_blank" rel="noreferrer">
                                {t("cvLink")}
                            </a>
                        ) : (
                            isVisible(t("cvTodo")) && <p className="todo">{t("cvTodo")}</p>
                        )}
                    </div>
                    <section className="about-block about-skills">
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
                </div>
                <Block title={t("aiTitle")} text={t("aiText")} />
            </div>
            <Contact />
        </main>
    )
}
