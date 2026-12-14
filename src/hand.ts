/**
 * My scanned marks in public/hand/ (transparent WebP).
 * size = the file's real pixel size [width, height]. Only used for the width/height
 * attributes (no layout jump), so update it when you add or rescan a file.
 * A missing file is simply left out.
 */
export type HandFile = { src: string; size: [number, number] }

export const HAND = {
    star: { src: "/hand/star.webp", size: [200, 200] },
    arrow: { src: "/hand/arrow.webp", size: [240, 160] },
    tape: { src: "/hand/tape.webp", size: [400, 140] },
} satisfies Record<string, HandFile>

/** Hand-drawn card numbers num-01.webp ... num-12.webp. */
export const HAND_NUMBERS = 12
export const handNumber = (n: number): HandFile => ({
    src: `/hand/num-${String(n).padStart(2, "0")}.webp`,
    size: [400, 400],
})
