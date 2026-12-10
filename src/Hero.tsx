import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react"
import { useLang } from "./i18n"
import RichText from "./RichText"
import HeroPhoto from "./HeroPhoto"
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

function TapBeat({ tempo }: { tempo: ReturnType<typeof useTapTempo> }) {
    const { t } = useLang()
    const { tap, count, bpm, announced } = tempo
    const lastKeyTap = useRef(0)

    // Taps land on press, not release, so the timing feels right.
    const onPointerDown = (e: PointerEvent) => {
        if (e.button === 0) tap()
    }
    const onKeyDown = (e: KeyboardEvent) => {
        if (e.key !== " " && e.key !== "Enter") return
        e.preventDefault()
        if (!e.repeat) {
            lastKeyTap.current = performance.now()
            tap()
        }
    }
    // stops the browser's own "click on Space release"
    const onKeyUp = (e: KeyboardEvent) => {
        if (e.key === " ") e.preventDefault()
    }
    // clicks without a pointer, e.g. from a screen reader
    const onClick = (e: MouseEvent) => {
        if (e.detail === 0 && performance.now() - lastKeyTap.current > 400) tap()
    }

    const counting = count > 0 && count < MIN_TAPS
    return (
        <span className="beat">
            <button
                type="button"
                className="btn btn-ghost beat-btn"
                aria-describedby="beat-hint"
                onPointerDown={onPointerDown}
                onKeyDown={onKeyDown}
                onKeyUp={onKeyUp}
                onClick={onClick}
            >
                {t("tapBeat")}
            </button>
            <span className="beat-readout" aria-hidden="true">
                {counting ? "●".repeat(count) : bpm ? `${bpm} BPM` : ""}
            </span>
            <span id="beat-hint" className="sr-only">
                {t("beatHint")}
            </span>
            <span className="sr-only" aria-live="polite">
                {announced ? t("beatResult").replace("{bpm}", String(announced)) : ""}
            </span>
            {/* points up at the button, sits in the empty space below it */}
            <Scribble
                src={HAND.arrow.src}
                size={HAND.arrow.size}
                width={64}
                top="calc(100% + 8px)"
                left="10px"
                rotate={-10}
                hideOnMobile
                eager
            />
        </span>
    )
}

/* ---------- name lettering ---------- */

/** My scanned lettering as the visible heading; the alt text keeps it a real, translated <h1>. */
function HeroName() {
    const { t, lang } = useLang()
    const sources = lang === "de" ? [HAND.nameDe.src, HAND.name.src] : [HAND.name.src]
    const [failed, setFailed] = useState(0)
    const src = sources[failed]

    // no scan (yet): the normal text heading
    if (!src) return <>{t("heroHi")}</>

    return (
        <img
            className="hero-name"
            src={src}
            alt={t("heroHi")}
            width={HAND.name.size[0]}
            height={HAND.name.size[1]}
            loading="eager"
            decoding="async"
            onError={() => setFailed((f) => f + 1)}
        />
    )
}

export default function Hero() {
    const { t, lang } = useLang()
    const tempo = useTapTempo()
    const beat = tempo.bpm ? ({ "--beat": `${60 / tempo.bpm}s` } as CSSProperties) : undefined

    return (
        <section className="hero container band band-olive" id="top">
            <div className="hero-text">
                <p className="kicker">{t("kicker")}</p>
                <div className="hero-title-wrap">
                    <h1 className="hero-title">
                        <HeroName key={lang} />
                        {/* the dot pulses to your tapped tempo; key restarts the animation */}
                        <span key={tempo.bpm ?? 0} className={`accent beat-dot${tempo.bpm ? " is-pulsing" : ""}`} style={beat}>
                            .
                        </span>
                    </h1>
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
                {/* heroLead in i18n.tsx, still to be rewritten */}
                <p className="lead">
                    <RichText text={t("heroLead")} />
                </p>
                <div className="actions">
                    <a className="btn btn-primary" href="#work">
                        {t("viewWork")} <ArrowIcon />
                    </a>
                    <TapBeat tempo={tempo} />
                </div>
            </div>
            <HeroPhoto />
        </section>
    )
}
