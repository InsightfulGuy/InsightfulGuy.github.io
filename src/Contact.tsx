import { useLang } from "./i18n"
import RichText from "./RichText"
import { ArrowIcon } from "./Hero"

const EMAIL = "tristan.evans@bluewin.ch"

/** Black strip at the bottom of the homepage and the about page. */
export default function Contact() {
    const { t } = useLang()
    return (
        <section className="section container contact band band-ink" id="contact" aria-labelledby="contact-title">
            <h2 id="contact-title" className="caption-title">
                {t("contactTitle")}
            </h2>
            <p>
                <RichText text={t("contactText")} />
            </p>
            {/* plain text, so you can select and copy it */}
            <p className="email">{EMAIL}</p>
            <a className="btn btn-primary" href={`mailto:${EMAIL}`}>
                {t("writeMe")} <ArrowIcon />
            </a>
            <div className="social">
                <a href="https://github.com/InsightfulGuy" target="_blank" rel="noreferrer">
                    GitHub
                </a>
                <a href="https://www.linkedin.com/in/tristan-evans-862b84222" target="_blank" rel="noreferrer">
                    LinkedIn
                </a>
            </div>
        </section>
    )
}
