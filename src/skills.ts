import type { Localized } from "./i18n"

export type SkillGroup = {
    title: Localized
    items: Localized[]
    learning?: boolean
}

// Design first, then code, then music. Only list things you could talk about for a minute.
export const skillGroups: SkillGroup[] = [
    {
        title: { en: "Design & images", de: "Design & Bild" },
        items: [
            "Figma",
            "Photoshop",
            "Gimp",
            { en: "Drawing", de: "Zeichnen" },
            "Zine & Collage",
            "Lettering",
            { en: "Character design", de: "Figurendesign" },
            { en: "Photography", de: "Fotografie" },
        ],
    },
    {
        title: "Code",
        items: ["TypeScript", "React", "Angular", "HTML & CSS", "Python", "Java"],
    },
    {
        title: { en: "Music", de: "Musik" },
        items: [
            { en: "Drums", de: "Schlagzeug" },
            { en: "Recording and producing songs", de: "Songs aufnehmen und produzieren" },
        ],
    },
    {
        title: { en: "Learning right now", de: "Lerne gerade" },
        items: [
            { en: "Typography", de: "Typografie" },
            { en: "Perspective", de: "Perspektive" },
            { en: "Photo composition", de: "Bildkomposition" },
            "Game Feel",
            "Unity & C#",
            "Blender",
        ],
        learning: true,
    },
]
