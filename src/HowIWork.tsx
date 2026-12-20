import { useLang } from "./i18n"
import Scribble from "./Scribble"
import { HAND } from "./hand"
import { isTodo, isVisible } from "./content/todo"

const STEPS = [1, 2, 3, 4, 5] as const

/** My process in five lines, on a notepad page. Texts: step1..5 in i18n.tsx. */
export default function HowIWork() {
    const { t } = useLang()
    return (
        <section className="how container" aria-labelledby="how-title">
            <div className="notepad">
                <h2 id="how-title">{t("howTitle")}</h2>
                <ol className="steps">
                    {STEPS.map((n) => (
                        <li key={n}>
                            <strong>{t(`step${n}`)}</strong>
                            <span>{t(`step${n}Text`)}</span>
                        </li>
                    ))}
                </ol>
                {isVisible(t("stepsNote")) && <p className={isTodo(t("stepsNote")) ? "steps-note todo" : "steps-note"}>{t("stepsNote")}</p>}
            </div>
            <div className="how-art" aria-hidden="true">
                <img src="/scrap/collage.webp" alt="" width={628} height={726} loading="lazy" decoding="async" />
                <Scribble src={HAND.spark.src} size={HAND.spark.size} width={54} top="-7%" right="4%" rotate={-8} />
                <Scribble src={HAND.strokes.src} size={HAND.strokes.size} width={110} bottom="2%" right="-6%" rotate={-12} />
            </div>
        </section>
    )
}
