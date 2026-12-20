import { useState } from "react"
import { useLang } from "./i18n"
import "./comic.css"

type PanelKey = 1 | 2 | 3

/*
 * The three hero panels: at the drums, one of my album sketches, my game.
 * Change the paths here to swap a picture. If a file is missing, its panel stays empty.
 */
// position = which part of the picture stays visible when the panel crops it (CSS object-position)
const PANELS: { n: PanelKey; src: string; width: number; height: number; photo?: boolean; position?: string }[] = [
    { n: 1, src: "/me/hero.webp", width: 1200, height: 856, photo: true, position: "75% 35%" },
    { n: 2, src: "/work/album-artwork/sketch-faces.webp", width: 967, height: 854 },
    { n: 3, src: "/work/mergers-misfits/cover-art.jpg", width: 1916, height: 1082 },
]

function Panel({ panel }: { panel: (typeof PANELS)[number] }) {
    const { t } = useLang()
    const [missing, setMissing] = useState(false)

    return (
        <figure className={`panel panel-${panel.n}`}>
            {missing ? (
                <div className="panel-placeholder" aria-hidden="true" />
            ) : (
                <img
                    className={panel.photo ? "is-photo" : undefined}
                    src={panel.src}
                    alt={t(`heroPanel${panel.n}Alt` as const)}
                    width={panel.width}
                    height={panel.height}
                    style={panel.position ? { objectPosition: panel.position } : undefined}
                    loading="eager"
                    decoding="async"
                    onError={() => setMissing(true)}
                />
            )}
            <figcaption className="panel-cap">{t(`heroPanel${panel.n}` as const)}</figcaption>
        </figure>
    )
}

/** Comic page instead of a big headline: three pictures, one short line each. */
export default function ComicPanels() {
    return (
        <div className="comic">
            {PANELS.map((p) => (
                <Panel key={p.n} panel={p} />
            ))}
        </div>
    )
}
