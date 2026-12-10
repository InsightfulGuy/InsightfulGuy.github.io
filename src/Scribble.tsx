import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react"
import { HAND_NUMBERS, handNumber } from "./hand"
import "./hand.css"

type LoadState = "loading" | "ok" | "missing"

/** Tracks whether an <img> loaded, also when it was already cached before React saw it. */
function useImageState(ref: RefObject<HTMLImageElement | null>, src: string) {
    const [state, setState] = useState<LoadState>("loading")
    useEffect(() => {
        const img = ref.current
        if (img?.complete) setState(img.naturalWidth > 0 ? "ok" : "missing")
        else setState("loading")
    }, [ref, src])
    return [state, setState] as const
}

type Length = number | string
const css = (v: Length | undefined) => (typeof v === "number" ? `${v}px` : v)

export type ScribbleProps = {
    src: string
    /** Display width: px number or any CSS length ("110%", "3rem"). */
    width: Length
    /** Optional fixed display height (stretches the scan, e.g. for underlines). */
    height?: Length
    /** Real pixel size of the file, for the width/height attributes. */
    size?: [number, number]
    top?: Length
    left?: Length
    right?: Length
    bottom?: Length
    /** Degrees. */
    rotate?: number
    hideOnMobile?: boolean
    /** Width factor on phones. Default 0.7, use 1 for marks sized in %. */
    mobileScale?: number
    /** Above the fold: load right away instead of lazy. */
    eager?: boolean
    className?: string
}

/**
 * One scanned, hand-drawn mark, absolutely positioned inside a relative parent.
 * Decorative only: hidden from screen readers, not clickable, gone if the file is missing.
 */
export default function Scribble(props: ScribbleProps) {
    const { src, size, rotate = 0, hideOnMobile, mobileScale = 0.7, eager, className } = props
    const ref = useRef<HTMLImageElement>(null)
    const [state, setState] = useImageState(ref, src)
    if (state === "missing") return null

    const style = {
        "--w": css(props.width),
        "--h": css(props.height),
        "--r": `${rotate}deg`,
        "--m": mobileScale,
        top: css(props.top),
        left: css(props.left),
        right: css(props.right),
        bottom: css(props.bottom),
    } as CSSProperties

    const classes = ["scribble", state === "ok" && "is-loaded", hideOnMobile && "scribble-desktop", props.height && "scribble-fill", className]
        .filter(Boolean)
        .join(" ")

    return (
        <img
            ref={ref}
            className={classes}
            src={src}
            alt=""
            aria-hidden="true"
            width={size?.[0]}
            height={size?.[1]}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            style={style}
            onLoad={() => setState("ok")}
            onError={() => setState("missing")}
        />
    )
}

/**
 * Card number for projects without a thumbnail: my hand-drawn num-XX.webp,
 * with the outlined serif number underneath as the fallback.
 */
export function HandNumber({ n }: { n: number }) {
    const file = n <= HAND_NUMBERS ? handNumber(n) : null
    const ref = useRef<HTMLImageElement>(null)
    const [state, setState] = useImageState(ref, file?.src ?? "")
    const number = String(n).padStart(2, "0")

    return (
        <>
            <span className="work-thumb-empty" aria-hidden="true">
                {number}
            </span>
            {file && state !== "missing" && (
                <span className={`work-thumb-hand${state === "ok" ? " is-loaded" : ""}`} aria-hidden="true">
                    <img
                        ref={ref}
                        src={file.src}
                        alt=""
                        width={file.size[0]}
                        height={file.size[1]}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        onLoad={() => setState("ok")}
                        onError={() => setState("missing")}
                    />
                </span>
            )}
        </>
    )
}
