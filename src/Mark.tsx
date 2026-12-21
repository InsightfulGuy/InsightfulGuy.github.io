import type { CSSProperties } from "react"
import { HAND, type HandName } from "./hand"

/*
 * My hand-drawn marks, always in the accent colour (the scan is used as a mask).
 * Roles, so they stay rare:
 *   star / spark  marks ONE thing per page
 *   strokes       underline under one key word (max one per page)
 *   arrow/arrow2  points to the main button or "next project"
 *   wave          divider for sound-related things
 * Decorative only: hidden from screen readers, in Calm mode and in print.
 */
export default function Mark({ name, className = "", style }: { name: HandName; className?: string; style?: CSSProperties }) {
    const file = HAND[name]
    return (
        <span
            className={`mark mark-${name} ${className}`}
            aria-hidden="true"
            style={{ "--mark": `url('${file.src}')`, aspectRatio: `${file.size[0]} / ${file.size[1]}`, ...style } as CSSProperties}
        />
    )
}
