import { useId, useState } from "react"
import type { Explorer as ExplorerData, Points as PointsData, Quote as QuoteData } from "./content/types"
import { useLang } from "./i18n"
import RichText from "./RichText"

/** Big highlighted sentence on a rust block. */
export function Quote({ quote }: { quote: QuoteData }) {
    const { tx } = useLang()
    return (
        <div className="pull-quote">
            {quote.kicker && <p className="kicker">{tx(quote.kicker)}</p>}
            <blockquote>
                <p>{tx(quote.text)}</p>
            </blockquote>
            {quote.note && (
                <p className="pull-quote-note">
                    <RichText text={tx(quote.note)} />
                </p>
            )}
        </div>
    )
}

/** Numbered cards, colours cycle through the palette. */
export function Points({ points }: { points: PointsData }) {
    const { tx } = useLang()
    return (
        <div className="points">
            {points.title && <h3 className="points-title">{tx(points.title)}</h3>}
            <ol className="points-list">
                {points.items.map((item, i) => (
                    <li key={i} className="point">
                        <span className="point-num" aria-hidden="true">
                            {String(i + 1).padStart(2, "0")}
                        </span>
                        <strong>{tx(item.title)}</strong>
                        {item.text && <span className="point-text">{tx(item.text)}</span>}
                    </li>
                ))}
            </ol>
        </div>
    )
}

/**
 * Image with clickable spots. Mouse: hover shows the text. Touch: tap.
 * Keyboard: tab through the spots, focus shows the text.
 */
export function Explorer({ data }: { data: ExplorerData }) {
    const { t, tx } = useLang()
    const [active, setActive] = useState<number | null>(null)
    const panelId = useId()
    const spot = active == null ? null : data.spots[active]
    const { image } = data

    return (
        <div className="explore">
            {data.intro && (
                <p className="explore-intro">
                    <RichText text={tx(data.intro)} />
                </p>
            )}
            <figure className="explore-figure">
                <div className="explore-stage">
                    {/* spots are placed in % of this box, so it only holds the image */}
                    <div className="explore-pic">
                        <img
                            src={image.src}
                            alt={tx(image.alt)}
                            width={image.width}
                            height={image.height}
                            loading="lazy"
                            decoding="async"
                        />
                        <ul className="explore-spots" aria-label={t("exploreLabel")}>
                            {data.spots.map((s, i) => {
                                const [left, top, width, height] = s.box
                                return (
                                    <li key={i}>
                                        <button
                                            type="button"
                                            className={`spot tone-${s.tone ?? "sand"}`}
                                            style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
                                            aria-pressed={active === i}
                                            aria-controls={panelId}
                                            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                                            onFocus={() => setActive(i)}
                                            onClick={() => setActive(i)}
                                        >
                                            <span
                                                className="spot-dot"
                                                aria-hidden="true"
                                                style={
                                                    s.dot && {
                                                        left: `${((s.dot[0] - left) / width) * 100}%`,
                                                        top: `${((s.dot[1] - top) / height) * 100}%`,
                                                    }
                                                }
                                            >
                                                {i + 1}
                                            </span>
                                            <span className="sr-only">{tx(s.name)}</span>
                                        </button>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>

                    {/* sits in the empty corner of the image on desktop, below it on phones */}
                    <div id={panelId} className="explore-panel" aria-live="polite">
                        {spot ? (
                            <>
                                <div className="explore-badges">
                                    <span className={`badge tone-${spot.tone ?? "sand"}`}>{tx(spot.kind)}</span>
                                    {spot.status && <span className="badge badge-outline">{tx(spot.status)}</span>}
                                </div>
                                <h3>{tx(spot.name)}</h3>
                                <p className="explore-hook">{tx(spot.hook)}</p>
                                <p>{tx(spot.text)}</p>
                            </>
                        ) : (
                            <p className="explore-hint">
                                <span aria-hidden="true">✦ </span>
                                {t("exploreHint")}
                            </p>
                        )}
                    </div>
                </div>
                {image.caption && (
                    <figcaption>
                        <RichText text={tx(image.caption)} />
                    </figcaption>
                )}
            </figure>
        </div>
    )
}
