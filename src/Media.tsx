import { useEffect, useRef, useState } from "react"
import type { Image, Media } from "./content/types"
import { useLang } from "./i18n"
import RichText from "./RichText"
import { isTodo, isVisible } from "./content/todo"
import Zoom from "./Zoom"

/** One image inside a "compare" pair, with its label above it as real text. */
function ComparePane({ image, label }: { image: Image; label: string }) {
    return (
        <div className="compare-pane">
            <p className="compare-label">{label}</p>
            <Zoom image={image} />
        </div>
    )
}

/** How long a frame may take before the screenshot and the link take over. */
const EMBED_WAIT_MS = 6000

/**
 * A playable app or game in a frame. Until it has loaded, a screenshot (or a plain
 * card) sits behind it, so there is never an empty grey box. If it doesn't load in
 * a few seconds it stays on the screenshot. "Open the app" is always there.
 */
function Embed({ item }: { item: Extract<Media, { type: "embed" }> }) {
    const { t, tx } = useLang()
    const [state, setState] = useState<"loading" | "loaded" | "failed">("loading")
    const box = useRef<HTMLDivElement>(null)
    const title = tx(item.title)

    // the frame loads lazily, so the clock only starts once it is on screen
    useEffect(() => {
        const el = box.current
        if (!el) return
        let timer: number | undefined
        const seen = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return
            seen.disconnect()
            timer = window.setTimeout(() => setState((s) => (s === "loading" ? "failed" : s)), EMBED_WAIT_MS)
        })
        seen.observe(el)
        return () => {
            seen.disconnect()
            window.clearTimeout(timer)
        }
    }, [item.src])

    return (
        <div ref={box} className={`embed is-${state}`} style={{ aspectRatio: item.aspectRatio ?? "16 / 9" }}>
            <div className="embed-fallback">
                {item.fallback ? (
                    <img src={item.fallback.src} alt={tx(item.fallback.alt)} width={item.fallback.width} height={item.fallback.height} loading="lazy" decoding="async" />
                ) : (
                    <p className="embed-name" aria-hidden="true">
                        {title}
                    </p>
                )}
                {state === "failed" && <p className="embed-note">{t("embedFailed")}</p>}
            </div>
            {/* stays in place when slow: if it loads later, it still takes over */}
            <iframe
                className="frame"
                src={item.src}
                title={title}
                allow="autoplay; fullscreen; gamepad; geolocation"
                allowFullScreen
                loading="lazy"
                onLoad={() => setState("loaded")}
            />
        </div>
    )
}

/** Labels on top of the image on big screens; numbers with a list below on phones. */
function Annotated({ item }: { item: Extract<Media, { type: "annotated" }> }) {
    const { tx } = useLang()
    return (
        <div className="annotated">
            <div className="annotated-pic">
                <Zoom image={item} />
                {item.labels.map((l, i) => (
                    <span key={i} className="annotated-label" style={{ left: `${l.x}%`, top: `${l.y}%` }} aria-hidden="true">
                        <b>{i + 1}</b>
                        <span>{tx(l.text)}</span>
                    </span>
                ))}
            </div>
            <ol className="annotated-legend">
                {item.labels.map((l, i) => (
                    <li key={i}>{tx(l.text)}</li>
                ))}
            </ol>
        </div>
    )
}

/** Dev only: a dashed box where a picture still has to go. Nothing on the live site. */
export function SlotBox({ label, kind = "image" }: { label: string; kind?: string }) {
    if (!import.meta.env.DEV) return null
    return (
        <div className={`slot slot-${kind}`}>
            <span>TODO ({kind}): {label}</span>
        </div>
    )
}

/** Every picture needs a caption. A missing one shows up as a TODO in `npm run dev`. */
const NEEDS_CAPTION = new Set<Media["type"]>(["image", "video", "compare", "annotated", "embed", "youtube"])

/** One image, video, audio clip, YouTube video, playable embed or before/after pair. */
export function MediaItem({ item }: { item: Media }) {
    const { t, tx } = useLang()
    if (item.type === "slot") {
        if (!import.meta.env.DEV) return null
        return (
            <figure className="media media-slot">
                <SlotBox label={tx(item.label)} kind={item.kind} />
                {item.caption && <figcaption>{tx(item.caption)}</figcaption>}
            </figure>
        )
    }
    const raw = item.caption ? tx(item.caption) : NEEDS_CAPTION.has(item.type) ? "TODO: add a caption" : ""
    const caption = isVisible(raw) ? raw : undefined
    let content
    let extra = null

    switch (item.type) {
        case "image": {
            // hand-drawn marks never sit on pictures, so `notes` isn't drawn anymore (use "annotated" for labels)
            content = <Zoom image={item} />
            if (item.full) {
                extra = (
                    <a className="full-res" href={item.full} target="_blank" rel="noreferrer">
                        {t("fullRes")}
                    </a>
                )
            }
            break
        }
        case "video":
            content = (
                <video
                    src={item.src}
                    poster={item.poster}
                    width={item.width}
                    height={item.height}
                    controls
                    playsInline
                    preload="metadata"
                    className={
                        item.width && item.height && item.height > item.width ? "portrait" : undefined
                    }
                />
            )
            break
        case "audio":
            content = <audio src={item.src} controls preload="metadata" />
            break
        case "youtube":
            content = (
                <iframe
                    className="frame"
                    src={`https://www.youtube-nocookie.com/embed/${item.id}`}
                    title={tx(item.title)}
                    allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    allowFullScreen
                    loading="lazy"
                />
            )
            break
        case "embed":
            content = <Embed item={item} />
            extra = (
                <>
                    <a className="btn btn-ghost embed-open" href={item.openUrl ?? item.src} target="_blank" rel="noreferrer">
                        {t("openApp")} ↗
                    </a>
                    {/* ZHdK: works must be viewable on the site, so a screenshot stands in when the frame can't load */}
                    {import.meta.env.DEV && !item.fallback && <span className="todo"> TODO: add a fallback screenshot (`fallback`)</span>}
                </>
            )
            break
        case "annotated":
            content = <Annotated item={item} />
            break
        case "compare":
            content = (
                <div className="compare">
                    <ComparePane image={item.before} label={tx(item.beforeLabel)} />
                    <ComparePane image={item.after} label={tx(item.afterLabel)} />
                </div>
            )
            break
    }

    return (
        <figure className={`media media-${item.type}`}>
            {content}
            {(caption || extra || (import.meta.env.DEV && item.todo)) && (
                <figcaption>
                    {caption && (
                        <span className={isTodo(caption) ? "todo" : undefined}>
                            <RichText text={caption} />
                        </span>
                    )}
                    {extra}
                    {import.meta.env.DEV && item.todo && <span className="todo"> {item.todo}</span>}
                </figcaption>
            )}
        </figure>
    )
}

export function MediaList({ items }: { items?: Media[] }) {
    if (!items?.length) return null
    return (
        <div className="media-list">
            {items.map((m, i) => (
                <MediaItem item={m} key={i} />
            ))}
        </div>
    )
}
