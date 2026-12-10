/**
 * My scanned marks in public/hand/ (transparent WebP).
 * size = the file's real pixel size [width, height]. Only used for the width/height
 * attributes (no layout jump), so update it when you add or rescan a file.
 * A missing file is simply left out.
 */
export type HandFile = { src: string; size: [number, number] }

export const HAND = {
    // "Hi, I'm Tristan" lettering. name-de.webp is optional; German falls back to name.webp
    name: { src: "/hand/name.webp", size: [1200, 300] },
    nameDe: { src: "/hand/name-de.webp", size: [1200, 300] },
    star: { src: "/hand/star.webp", size: [200, 200] },
    arrow: { src: "/hand/arrow.webp", size: [240, 160] },
    underline: { src: "/hand/underline.webp", size: [1200, 120] },
    tape: { src: "/hand/tape.webp", size: [400, 140] },
} satisfies Record<string, HandFile>

/** Hand-drawn card numbers num-01.webp ... num-12.webp. */
export const HAND_NUMBERS = 12
export const handNumber = (n: number): HandFile => ({
    src: `/hand/num-${String(n).padStart(2, "0")}.webp`,
    size: [400, 400],
})
