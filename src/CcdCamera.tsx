import { useState, type KeyboardEvent } from "react"
import { ccdPhotos } from "./content/ccd"
import { useLang } from "./i18n"

/*
 * Adjust these to your camera.webp. All values are % of the camera image
 * (left/top = top-left corner, width/height = size; button size = % of camera width).
 */
const CAMERA = { src: "/me/camera.webp", width: 1200, height: 800 }
const SCREEN = { left: 8, top: 14, width: 58, height: 64 }
const BUTTONS = {
    prev: { left: 74, top: 46, size: 8 },
    next: { left: 86, top: 46, size: 8 },
}

const pct = (n: number) => `${n}%`
const pad = (n: number) => String(n).padStart(2, "0")

/** A floating camera whose screen flips through my CCD photos. */
export default function CcdCamera() {
    const { t, tx } = useLang()
    const [index, setIndex] = useState(0)
    const [cameraMissing, setCameraMissing] = useState(false)
    const [broken, setBroken] = useState<Set<number>>(() => new Set())

    const count = ccdPhotos.length
    const photo = count ? ccdPhotos[index] : null
    const go = (step: number) => {
        if (count) setIndex((i) => (i + step + count) % count)
    }

    const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "ArrowLeft") go(-1)
        else if (e.key === "ArrowRight") go(1)
        else return
        e.preventDefault()
    }

    const position = t("ccdPosition").replace("{n}", String(index + 1)).replace("{total}", String(count))
    const button = (dir: "prev" | "next") => {
        const b = BUTTONS[dir]
        return (
            <button
                type="button"
                className={`ccd-btn ccd-${dir}`}
                style={{ left: pct(b.left), top: pct(b.top), width: pct(b.size) }}
                aria-label={t(dir === "prev" ? "ccdPrev" : "ccdNext")}
                title={t(dir === "prev" ? "ccdPrev" : "ccdNext")}
                onClick={() => go(dir === "prev" ? -1 : 1)}
                disabled={count < 2}
            >
                <span aria-hidden="true">{dir === "prev" ? "‹" : "›"}</span>
            </button>
        )
    }

    return (
        <figure className="ccd">
            <div className="ccd-float">
                <div
                    className={`ccd-body${cameraMissing ? " ccd-drawn" : ""}`}
                    style={{ aspectRatio: `${CAMERA.width} / ${CAMERA.height}` }}
                    role="group"
                    aria-roledescription={t("ccdRole")}
                    aria-label={t("ccdLabel")}
                    tabIndex={0}
                    onKeyDown={onKeyDown}
                >
                    {!cameraMissing && (
                        // decorative, the group label already says what this is
                        <img
                            className="ccd-camera"
                            src={CAMERA.src}
                            alt=""
                            width={CAMERA.width}
                            height={CAMERA.height}
                            loading="lazy"
                            decoding="async"
                            onError={() => setCameraMissing(true)}
                        />
                    )}

                    <div
                        className="ccd-screen"
                        style={{
                            left: pct(SCREEN.left),
                            top: pct(SCREEN.top),
                            width: pct(SCREEN.width),
                            height: pct(SCREEN.height),
                        }}
                    >
                        {photo && !broken.has(index) ? (
                            // key = index, so every new photo fades in
                            <img
                                key={index}
                                className="ccd-photo"
                                src={photo.src}
                                alt={tx(photo.alt)}
                                width={photo.width}
                                height={photo.height}
                                loading="lazy"
                                decoding="async"
                                onError={() => setBroken((s) => new Set(s).add(index))}
                            />
                        ) : (
                            <span key={`empty-${index}`} className="ccd-photo ccd-empty">
                                {/* no photos yet: a dark screen, the text is only for screen readers */}
                                {photo ? tx(photo.alt) : <span className="sr-only">{t("ccdNoPhotos")}</span>}
                            </span>
                        )}
                        {count > 0 && (
                            <span className="ccd-counter" aria-hidden="true">
                                {pad(index + 1)} / {pad(count)}
                            </span>
                        )}
                    </div>

                    {button("prev")}
                    {button("next")}
                </div>
            </div>

            {photo?.caption && <figcaption className="ccd-caption">{tx(photo.caption)}</figcaption>}
            <p className="sr-only" aria-live="polite">
                {count > 0 ? position : ""}
            </p>
        </figure>
    )
}
