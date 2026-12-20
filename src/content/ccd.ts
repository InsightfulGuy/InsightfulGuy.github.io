/*
 * Photos shown on the CCD camera in the About section.
 * Put the files in public/me/ccd/ (WebP, ideally under ~300 KB each) and add one entry per photo.
 * width/height = the real pixel size of the file (stops the screen from jumping while loading).
 */
export type CcdPhoto = {
    src: string
    /** What's in the photo, for screen readers. Required. */
    alt: { en: string; de: string }
    caption?: { en: string; de: string }
    width: number
    height: number
}

// One photo so the screen isn't empty. Add your CCD photos here, e.g. "/me/ccd/01.webp".
export const ccdPhotos: CcdPhoto[] = [
    {
        src: "/me/hero.webp",
        alt: {
            en: "Tristan playing his electronic drum kit in a dark room",
            de: "Tristan spielt in einem dunklen Zimmer auf seinem E-Drum-Set",
        },
        width: 1200,
        height: 856,
    },
]
