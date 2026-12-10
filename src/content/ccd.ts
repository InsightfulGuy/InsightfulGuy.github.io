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

export const ccdPhotos: CcdPhoto[] = [
    {
        src: "/me/ccd/01.webp",
        alt: { en: "PLACEHOLDER: describe photo 1", de: "PLATZHALTER: Foto 1 beschreiben" },
        caption: { en: "PLACEHOLDER: caption 1", de: "PLATZHALTER: Bildtext 1" },
        width: 1200,
        height: 900,
    },
    {
        src: "/me/ccd/02.webp",
        alt: { en: "PLACEHOLDER: describe photo 2", de: "PLATZHALTER: Foto 2 beschreiben" },
        caption: { en: "PLACEHOLDER: caption 2", de: "PLATZHALTER: Bildtext 2" },
        width: 1200,
        height: 900,
    },
]
