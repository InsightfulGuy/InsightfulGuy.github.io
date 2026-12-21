/**
 * Hand-drawn marks in public/hand/ (transparent WebP).
 * size = the file's real pixel size [width, height]. Only used for the width/height
 * attributes (no layout jump), so update it when you add or rescan a file.
 * A missing file is simply left out.
 */
export type HandFile = { src: string; size: [number, number] }

export const HAND = {
    star: { src: "/hand/star.webp", size: [140, 132] },
    arrow: { src: "/hand/arrow.webp", size: [274, 181] },
    notes: { src: "/hand/notes.webp", size: [186, 221] },
    strokes: { src: "/hand/strokes.webp", size: [432, 207] },
    spark: { src: "/hand/spark.webp", size: [146, 220] },
    arrow2: { src: "/hand/arrow2.webp", size: [183, 194] },
    wave: { src: "/hand/wave.webp", size: [851, 59] },
} satisfies Record<string, HandFile>

export type HandName = keyof typeof HAND

/** Hand-drawn card numbers num-01.webp ... num-12.webp. */
export const HAND_NUMBERS = 12
export const handNumber = (n: number): HandFile => ({
    src: `/hand/num-${String(n).padStart(2, "0")}.webp`,
    size: [400, 400],
})
