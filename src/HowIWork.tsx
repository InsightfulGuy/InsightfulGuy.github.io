import { useLang } from "./i18n"
import { isTodo, isVisible } from "./content/todo"
import Mark from "./Mark"

const STEPS = [1, 2, 3, 4, 5] as const

/** My process in five numbered steps, right on the page. Texts: step1..5 in i18n.tsx. */
export default function HowIWork() {
    const { t } = useLang()
    return (
        <section className="section container how" aria-labelledby="how-title">
            <h2 id="how-title" className="caption-title how-title">
                {t("howTitle")}
                {/* the one underline on the homepage */}
                <Mark name="strokes" className="mark-underline" />
            </h2>
            <ol className="steps">
                {STEPS.map((n) => (
                    <li key={n}>
                        <span className="step-num" aria-hidden="true">
                            {String(n).padStart(2, "0")}
                        </span>
                        <strong>{t(`step${n}`)}</strong>
                        <span>{t(`step${n}Text`)}</span>
                    </li>
                ))}
            </ol>
            {isVisible(t("stepsNote")) && <p className={isTodo(t("stepsNote")) ? "steps-note todo" : "steps-note"}>{t("stepsNote")}</p>}
        </section>
    )
}
