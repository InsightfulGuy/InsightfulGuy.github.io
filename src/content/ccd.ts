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

// empty for now: the camera screen just stays dark. Example entry:
// {
//     src: "/me/ccd/01.webp",
//     alt: { en: "What's in the photo", de: "Was auf dem Foto ist" },
//     caption: { en: "Short caption", de: "Kurzer Bildtext" },
//     width: 1200,
//     height: 900,
// },
export const ccdPhotos: CcdPhoto[] = []
