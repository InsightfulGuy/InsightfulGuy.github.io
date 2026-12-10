import { useState } from "react"
import { useLang } from "./i18n"

// swap the file anytime, the colours come from the filter below
const PHOTO = { src: "/me/hero.webp", width: 800, height: 1000 }

// duotone ends: dark -> ink #17170f, light -> soft rust #f0d2c4 (sRGB 0..1).
// full rust would sink into the olive hero band, so the photo uses the light tint.
const DARK = [23 / 255, 23 / 255, 15 / 255]
const LIGHT = [240 / 255, 210 / 255, 196 / 255]
const table = (i: number) => `${DARK[i].toFixed(3)} ${LIGHT[i].toFixed(3)}`

/** Four-point ✦ sparkle. */
export function Sparkle({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M12 0c.9 6.6 4.8 10.6 12 12-7.2 1.4-11.1 5.4-12 12-.9-6.6-4.8-10.6-12-12C7.2 10.6 11.1 6.6 12 0z" />
        </svg>
    )
}

/** Drumming photo in the hero, recoloured to the site palette. Renders nothing if the file is missing. */
export default function HeroPhoto() {
    const { t } = useLang()
    const [missing, setMissing] = useState(false)
    if (missing) return null

    return (
        <figure className="hero-photo">
            <svg className="svg-defs" aria-hidden="true" focusable="false">
                <filter id="hero-duotone" colorInterpolationFilters="sRGB">
                    <feColorMatrix type="saturate" values="0" />
                    <feComponentTransfer>
                        <feFuncR type="table" tableValues={table(0)} />
                        <feFuncG type="table" tableValues={table(1)} />
                        <feFuncB type="table" tableValues={table(2)} />
                    </feComponentTransfer>
                </filter>
            </svg>
            <img
                src={PHOTO.src}
                alt={t("heroPhotoAlt")}
                width={PHOTO.width}
                height={PHOTO.height}
                // above the fold, so no lazy-loading here
                loading="eager"
                decoding="async"
                onError={() => setMissing(true)}
            />
            <Sparkle className="sparkle sparkle-1" />
            <Sparkle className="sparkle sparkle-2" />
            <Sparkle className="sparkle sparkle-3" />
        </figure>
    )
}
