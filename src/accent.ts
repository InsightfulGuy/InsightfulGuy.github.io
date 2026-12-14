import type { CSSProperties } from "react"

/** One pop colour per project, in this order. Same colour on its card and its page. */
const ACCENTS = ["--pink", "--cyan", "--yellow", "--purple"] as const

export const accentStyle = (index: number) =>
    ({ "--pop": `var(${ACCENTS[((index % ACCENTS.length) + ACCENTS.length) % ACCENTS.length]})` }) as CSSProperties
