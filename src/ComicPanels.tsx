import { useState } from "react"
import { useLang } from "./i18n"
import "./comic.css"

type PanelKey = 1 | 2 | 3

/*
 * The three hero panels. Drop the files into public/me/ with these names
 * (or change the paths here). Until a file exists, its panel just stays empty.
 * hero.webp = you at the drums, panel-drawing.webp = a drawing or collage,
 * panel-game.webp = a screenshot or pixel art from your game.
 */
// position = which part of the picture stays visible when the panel crops it (CSS object-position)
const PANELS: { n: PanelKey; src: string; width: number; height: number; photo?: boolean; position?: string }[] = [
    { n: 1, src: "/me/hero.webp", width: 1200, height: 856, photo: true, position: "75% 35%" },
    { n: 2, src: "/me/panel-drawing.webp", width: 800, height: 600 },
    { n: 3, src: "/me/panel-game.webp", width: 800, height: 600 },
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
