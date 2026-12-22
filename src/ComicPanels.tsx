import { useState } from "react"
import { useLang } from "./i18n"

type PanelKey = 1 | 2 | 3

/*
 * The three hero pictures: at the drums, one of my album sketches, my game.
 * Change the paths here to swap a picture. If a file is missing, its spot stays empty.
 */
// position = which part of the picture stays visible when it's cropped (CSS object-position)
const SHOTS: { n: PanelKey; src: string; width: number; height: number; position?: string }[] = [
    { n: 1, src: "/me/hero.webp", width: 1200, height: 856, position: "75% 35%" },
    { n: 2, src: "/work/album-artwork/sketch-faces.webp", width: 967, height: 854 },
    { n: 3, src: "/work/mergers-misfits/Mergers_and_Misfits_Cover.png", width: 3000, height: 1688 },
]

function Shot({ shot }: { shot: (typeof SHOTS)[number] }) {
    const { t } = useLang()
    const [missing, setMissing] = useState(false)

    return (
        <figure className="hero-shot">
            {missing ? (
                <div className="hero-shot-empty" aria-hidden="true" />
            ) : (
                <img
                    src={shot.src}
                    alt={t(`heroPanel${shot.n}Alt` as const)}
                    width={shot.width}
                    height={shot.height}
                    style={shot.position ? { objectPosition: shot.position } : undefined}
                    loading="eager"
                    decoding="async"
                    onError={() => setMissing(true)}
                />
            )}
            <figcaption>{t(`heroPanel${shot.n}` as const)}</figcaption>
        </figure>
    )
}

/** Three clean pictures in a row, a short caption under each. */
export default function HeroImages() {
    return (
        <div className="hero-shots">
            {SHOTS.map((s) => (
                <Shot key={s.n} shot={s} />
            ))}
        </div>
    )
}
