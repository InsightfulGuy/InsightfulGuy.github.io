import type { Localized } from "./i18n"

export type SkillGroup = {
    title: Localized
    items: Localized[]
    learning?: boolean
}

// "learning" groups are shown first. Only list things you could talk about for a minute.
export const skillGroups: SkillGroup[] = [
    {
        title: { en: "Programming languages", de: "Programmiersprachen" },
        items: ["Java", "JavaScript", "TypeScript", "Python", "HTML", "CSS", "SCSS"],
    },
    {
        title: "Frameworks",
        items: ["Angular", "React", "Spring"],
    },
    {
        title: { en: "Technologies", de: "Technologien" },
        items: ["AWS", "Docker", "Jenkins", "Grafana", "Prometheus", "MongoDB", "MySQL"],
    },
    {
        title: "Designing Tools",
        items: ["Figma", "Adobe Photoshop", "Gimp"],
    },
    {
        title: { en: "Drawing & animation", de: "Zeichnen & Animation" },
        items: [
            { en: "Character design", de: "Figurendesign" },
            "Zine & collage",
            "Lettering",
            { en: "Frame-by-frame animation", de: "Frame-by-Frame-Animation" },
        ],
    },
    {
        title: { en: "Photography", de: "Fotografie" },
        items: [{ en: "CCD camera", de: "CCD-Kamera" }, { en: "Photo editing", de: "Bildbearbeitung" }],
    },
    {
        title: { en: "Currently learning: design and art", de: "Lerne gerade: Design und Kunst" },
        items: [
            { en: "Perspective", de: "Perspektive" },
            "Gesture drawing",
            { en: "Photo composition", de: "Bildkomposition" },
            { en: "Working with light", de: "Arbeiten mit Licht" },
            "Prototyping",
            { en: "Typography", de: "Typografie" },
            "Game feel",
            { en: "Video Editing", de: "Video Editierung" }
        ],
        learning: true,
    },
    {
        title: { en: "Currently learning: tech", de: "Lerne gerade: Tech" },
        items: ["Rust", "C#", "Unity", "Blender"],
        learning: true,
    },
]
