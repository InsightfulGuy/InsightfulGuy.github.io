import { useState } from "react"
import { useLang } from "./i18n"

const PHOTO = { src: "/me/cutout.webp", width: 800, height: 1000 }

// pill texts live in i18n (portraitPill1..3), positions in visuals.css (.pill-1..3)
const PILLS = ["portraitPill1", "portraitPill2", "portraitPill3"] as const

/** Cut-out photo over an olive frame with a soft rust circle, plus small labels. */
export default function Portrait() {
    const { t } = useLang()
    const [missing, setMissing] = useState(false)

    return (
        <figure className="portrait">
            <div className="portrait-frame" aria-hidden="true">
                <span className="portrait-circle" />
            </div>
            {!missing && (
                <img
                    className="portrait-photo"
                    src={PHOTO.src}
                    alt={t("portraitAlt")}
                    width={PHOTO.width}
                    height={PHOTO.height}
                    loading="lazy"
                    decoding="async"
                    onError={() => setMissing(true)}
                />
            )}
            <ul className="portrait-pills" aria-label={t("portraitPillsLabel")}>
                {PILLS.map((key, i) => (
                    <li key={key} className={`pill pill-${i + 1}`}>
                        {t(key)}
                    </li>
                ))}
            </ul>
        </figure>
    )
}
