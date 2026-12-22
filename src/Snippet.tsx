import { useEffect, useRef, useState, type ReactNode } from "react"
import { useLang } from "./i18n"
import { useIsCalm } from "./calm"

// only one snippet plays at a time
let current: HTMLAudioElement | null = null

/**
 * A short part of my own music on top of an image (the album cover).
 * Small play button, never autoplays, stops when you leave the page.
 * Calm mode: no button on the image, a normal audio player below it instead.
 */
export default function Snippet({ src, children }: { src: string; children: ReactNode }) {
    const { t } = useLang()
    const calm = useIsCalm()
    const audio = useRef<HTMLAudioElement>(null)
    const [playing, setPlaying] = useState(false)

    useEffect(() => {
        const el = audio.current
        const stop = () => el?.pause()
        const onHide = () => document.hidden && stop()
        document.addEventListener("visibilitychange", onHide)
        window.addEventListener("pagehide", stop)
        return () => {
            stop()
            if (current === el) current = null
            document.removeEventListener("visibilitychange", onHide)
            window.removeEventListener("pagehide", stop)
        }
    }, [])

    const toggle = () => {
        const el = audio.current
        if (!el) return
        if (el.paused) void el.play().catch(() => setPlaying(false))
        else el.pause()
    }

    return (
        <>
            <div className="snippet">
                {children}
                {!calm && (
                    <button type="button" className="snippet-btn" onClick={toggle} aria-label={playing ? t("pauseSnippet") : t("playSnippet")}>
                        <svg aria-hidden="true" viewBox="0 0 24 24">
                            {playing ? <path d="M7 5h3v14H7zM14 5h3v14h-3z" /> : <path d="M8 5l11 7-11 7z" />}
                        </svg>
                    </button>
                )}
            </div>
            <audio
                ref={audio}
                src={src}
                preload="none"
                controls={calm}
                className="snippet-player"
                aria-label={t("playSnippet")}
                onPlay={(e) => {
                    if (current && current !== e.currentTarget) current.pause()
                    current = e.currentTarget
                    setPlaying(true)
                }}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
            />
        </>
    )
}
