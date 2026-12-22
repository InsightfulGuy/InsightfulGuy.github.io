import { useRef, useState, type PointerEvent } from "react"
import { useLang } from "./i18n"
import { workHref } from "./router"

export type Topic = "music" | "games" | "apps" | "zines"

/*
 * The cover picture. The topic buttons on the left switch it: hover, focus or tap.
 * Default: the photo of me at the drums. Change paths here to swap a picture.
 * position = which part stays visible when it's cropped (CSS object-position).
 */
export const TOPICS: {
    id: Topic
    src: string
    width: number
    height: number
    position?: string
    /** the photo of me: brightened, with grain and a pink stage light that follows the mouse */
    stage?: boolean
    project: string
}[] = [
    { id: "music", src: "/me/hero.webp", width: 1200, height: 856, position: "50% 30%", stage: true, project: "album" },
    { id: "games", src: "/work/mergers-misfits/Mergers_and_Misfits_Cover.png", width: 3000, height: 1688, position: "70% 50%", project: "mergers-misfits" },
    { id: "apps", src: "/work/mapvent/cover.png", width: 512, height: 512, project: "mapvent" },
    { id: "zines", src: "/work/album-artwork/sketch-faces.webp", width: 967, height: 854, project: "drawings" },
]

/** Big picture on the right of the cover, with a caption and a link to the matching project. */
export default function CoverPicture({ topic }: { topic: Topic }) {
    const { t } = useLang()
    const [missing, setMissing] = useState<Record<string, boolean>>({})
    const active = TOPICS.find((x) => x.id === topic) ?? TOPICS[0]
    const n = TOPICS.indexOf(active) + 1
    const frame = useRef<HTMLDivElement>(null)

    // the light follows the mouse; written straight to CSS variables, no re-render
    const follow = (e: PointerEvent<HTMLDivElement>) => {
        const el = frame.current
        if (!el || e.pointerType !== "mouse") return
        const r = el.getBoundingClientRect()
        el.style.setProperty("--lx", `${((e.clientX - r.left) / r.width) * 100}%`)
        el.style.setProperty("--ly", `${((e.clientY - r.top) / r.height) * 100}%`)
    }

    return (
        <figure className="cover-pic">
            <div ref={frame} className={`cover-pic-frame${active.stage ? " is-stage" : ""}`} onPointerMove={follow}>
                {TOPICS.map((x, i) => {
                    const on = x.id === active.id
                    return missing[x.id] ? null : (
                        <img
                            key={x.id}
                            className={[on ? "is-on" : "", x.stage ? "stage-photo" : ""].join(" ").trim() || undefined}
                            src={x.src}
                            // only the picture you see is read out
                            alt={on ? t(`topicAlt_${x.id}`) : ""}
                            aria-hidden={on ? undefined : true}
                            width={x.width}
                            height={x.height}
                            style={x.position ? { objectPosition: x.position } : undefined}
                            loading={i === 0 ? "eager" : "lazy"}
                            decoding="async"
                            onError={() => setMissing((m) => ({ ...m, [x.id]: true }))}
                        />
                    )
                })}
                <span className="cover-light" aria-hidden="true" />
                <span className="cover-grain" aria-hidden="true" />
                <span className="cover-pic-count" aria-hidden="true">
                    {String(n).padStart(2, "0")} / {String(TOPICS.length).padStart(2, "0")}
                </span>
            </div>
            <figcaption aria-live="polite">
                <span>{t(`topicCaption_${active.id}`)}</span>
                <a href={workHref(active.project)}>{t("topicProject")} →</a>
            </figcaption>
        </figure>
    )
}
