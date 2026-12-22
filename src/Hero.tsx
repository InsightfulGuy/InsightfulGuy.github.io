import { useLang } from "./i18n"
import HeroImages from "./ComicPanels"
import Mark from "./Mark"

export const ArrowIcon = () => (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="icon">
        <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
)

/** Name, what this is, a short intro, three pictures, one button. */
export default function Hero() {
    const { t } = useLang()

    return (
        <section className="hero container" id="top">
            <div className="ed-cover">
                <h1 className="ed-cover-name">Tristan Evans</h1>
                <hr className="ed-rule" />
                <p className="ed-cover-line">{t("coverLine")}</p>
            </div>
            <div className="hero-intro">
                {/* heroHello has no full stop of its own */}
                <p>{t("heroHello")}.</p>
                <p className="hero-note">
                    {t("heroInterest")} {t("heroNote")}
                </p>
                {/* the one spark on the homepage */}
                <Mark name="spark" className="mark-intro" />
            </div>
            <HeroImages />
            <div className="actions hero-actions">
                <a className="btn btn-primary" href="#work">
                    {t("viewWork")} <ArrowIcon />
                </a>
                <Mark name="arrow" className="mark-to-button" />
            </div>
        </section>
    )
}
