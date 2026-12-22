import { useState } from "react"
import { useLang } from "./i18n"
import CoverPicture, { TOPICS, type Topic } from "./ComicPanels"
import Mark from "./Mark"

export const ArrowIcon = () => (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="icon">
        <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
)

/**
 * The cover: name and intro on the left, a big picture on the right.
 * The topic buttons switch the picture (hover, focus or tap), so the first thing
 * on the page is already something you can try.
 */
export default function Hero() {
    const { t } = useLang()
    const [topic, setTopic] = useState<Topic>("music")

    return (
        <section className="hero cover container" id="top">
            <div className="cover-text">
                <p className="cover-kicker">{t("coverKicker")}</p>
                <h1 className="ed-cover-name">Tristan Evans</h1>
                <hr className="ed-rule" />
                <div className="hero-intro">
                    {/* heroHello has no full stop of its own */}
                    <p>{t("heroHello")}.</p>
                </div>

                <div className="cover-topics" role="group" aria-label={t("topicLabel")}>
                    <span className="cover-topics-label">{t("topicLabel")}</span>
                    {TOPICS.map((x) => (
                        <button
                            key={x.id}
                            type="button"
                            aria-pressed={topic === x.id}
                            onClick={() => setTopic(x.id)}
                            onFocus={() => setTopic(x.id)}
                            onPointerEnter={(e) => e.pointerType === "mouse" && setTopic(x.id)}
                        >
                            {t(`topic_${x.id}`)}
                        </button>
                    ))}
                    <Mark name="spark" className="mark-intro" />
                </div>

                <div className="actions hero-actions">
                    <a className="btn btn-primary" href="#work">
                        {t("viewWork")} <ArrowIcon />
                    </a>
                </div>
            </div>

            <CoverPicture topic={topic} />
        </section>
    )
}
