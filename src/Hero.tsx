import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react"
import { useLang } from "./i18n"
import ComicPanels from "./ComicPanels"
import Scribble from "./Scribble"
import { HAND } from "./hand"

export const ArrowIcon = () => (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="icon">
        <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
)

/* ---------- tap the beat ---------- */

const MIN_TAPS = 4
const MAX_TAPS = 8 // only the last few taps count, so you can change tempo
const RESET_MS = 2000

function useTapTempo() {
    const taps = useRef<number[]>([])
    const timer = useRef<number | undefined>(undefined)
    const [count, setCount] = useState(0)
    const [bpm, setBpm] = useState<number | null>(null)
    // screen readers hear the result once, when you stop tapping
    const [announced, setAnnounced] = useState<number | null>(null)

    useEffect(() => () => window.clearTimeout(timer.current), [])

    const tap = () => {
        const now = performance.now()
        const list = taps.current
        if (list.length && now - list[list.length - 1] > RESET_MS) list.length = 0
        list.push(now)
        if (list.length > MAX_TAPS) list.shift()
        setCount(list.length)

        let result: number | null = null
        if (list.length >= MIN_TAPS) {
            const raw = (60000 * (list.length - 1)) / (now - list[0])
            result = Math.round(Math.min(300, Math.max(30, raw)))
            setBpm(result)
        }

        window.clearTimeout(timer.current)
        timer.current = window.setTimeout(() => {
            taps.current = []
            setCount(0)
            if (result) setAnnounced(result)
        }, RESET_MS)
    }

    return { tap, count, bpm, announced }
}


export default function Hero() {
    const { t } = useLang()
    const tempo = useTapTempo()
    const beat = tempo.bpm ? ({ "--beat": `${60 / tempo.bpm}s` } as CSSProperties) : undefined

    return (
        <section className="hero hero-comic container band band-olive" id="top">
            {/* cover: name, a thick rule, what this is */}
            <div className="ed-cover">
                <h1 className="ed-cover-name">Tristan Evans</h1>
                <hr className="ed-rule" />
                <p className="ed-cover-line">{t("coverLine")}</p>
            </div>
            <div className="hero-text">
                {/* like the first thing I'd say in the interview, in a speech bubble pointing at panel 1 */}
                <div className="hero-title-wrap">
                    <p className="hero-title bubble">
                        {t("heroHello")}
                        {/* the dot pulses to your tapped tempo; key restarts the animation */}
                        <span key={tempo.bpm ?? 0} className={`accent beat-dot${tempo.bpm ? " is-pulsing" : ""}`} style={beat}>
                            .
                        </span>
                    </p>
                    <Scribble
                        src={HAND.star.src}
                        size={HAND.star.size}
                        width={46}
                        top="-6px"
                        left="calc(100% + 6px)"
                        rotate={12}
                        hideOnMobile
                        eager
                    />
                </div>
                {/* pictures instead of a paragraph; captions are heroPanel1..3 in i18n.tsx */}
                <ComicPanels />
                <p className="hero-note">
                    {t("heroInterest")} {t("heroNote")}
                </p>
                <div className="actions">
                    <a className="btn btn-primary" href="#work">
                        {t("viewWork")} <ArrowIcon />
                    </a>
                    <Scribble src={HAND.arrow2.src} size={HAND.arrow2.size} width={54} top="18px" left="calc(100% + 16px)" rotate={14} hideOnMobile />
                </div>
            </div>
        </section>
    )
}
