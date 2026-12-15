import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

export type Lang = "en" | "de"
export const LANGS: Lang[] = ["en", "de"]

/**
 * Text that can be translated. Either a plain string (same in every language)
 * or { en: "...", de: "..." }. If "de" is missing, English is shown.
 */
export type Localized = string | { en: string; de?: string }

export function pick(text: Localized, lang: Lang): string {
    return typeof text === "string" ? text : (text[lang] ?? text.en)
}

/* ---------- interface text ---------- */

const en = {
    pageTitle: "Tristan Evans · Portfolio",
    skip: "Skip to content",
    navLabel: "Main navigation",
    homeLink: "Tristan Evans, home",
    langLabel: "Language",
    navWork: "Projects",
    navAbout: "About me",
    navContact: "Say hi",

    kicker: "Apprentice application developer",
    heroHi: "Hi, I'm Tristan",
    // drafts from your own texts on the site; change anything that doesn't sound like you
    heroHello: "Hey, I'm Tristan! I'm doing an apprenticeship as a developer, and in my free time I make music, drawings and little games",
    heroNote: "What I want to learn next: how code, pictures and sound can work together for the people who use them.",
    // hero comic panels: drafts from heroDesignIntro, rewrite them in your own words
    heroPanel1: "I play drums and record music",
    heroPanel2: "I draw in a messy zine and collage style.",
    heroPanel3: "I make games for fun",
    heroLead:
        "I do programming tasks/study during the week and games + music in my free time. Currently doing my apprenticeship at [Worldline Schweiz AG](https://worldline.com/en-ch/home) and my Berufsschule at [TBZ](https://tbz.ch/).",
    heroDesignIntro:
        "I’m Tristan, an application developer in training. Outside of work I make pixel-art games, record music and draw in a messy zine/collage style. What interests me most is the moment where code, image and sound meet the person using them.",
    viewWork: "See what I've made",
    heroPanel1Alt: "Tristan playing his electronic drum kit in a dark room, a laptop open next to the cymbals",
    // describe the drawing / screenshot here once you add them
    heroPanel2Alt: "",
    heroPanel3Alt: "",
    beatHint: "Tap at least 4 times to see the tempo.",
    beatResult: "Your tempo: {bpm} BPM",

    workTitle: "Stuff I've made so far",
    statusWip: "Work in progress",
    draft: "Draft · not on live site",

    allWork: "All work",
    moreWork: "More work",
    previous: "Previous",
    next: "Next",
    notFound: "Project not found",
    year: "Year",
    role: "Role",
    section_idea: "Idea",
    section_process: "Process",
    section_outcome: "Outcome",
    section_people: "People",
    section_reflection: "Reflection",
    fullRes: "Full resolution ↗",
    openImage: "Open image",
    prevImage: "Previous image",
    nextImage: "Next image",

    aboutTitle: "A bit about me",
    aboutText:
        "I like building things that line up with my interests. At work that's web apps and backend code; at home it's Indie Games, recording songs and whatever media I'm into at the moment" +
        ". Otherwise I really got into photography and I want to somehow implement it into a project someday :)",
    skillsTitle: "Tools I've used so far",
    githubLink: "More code and programming portfolio on GitHub ↗",
    portraitAlt: "Tristan, cut-out portrait from the shoulders up",
    portraitPillsLabel: "About me in short",
    // short labels next to the portrait; empty ones are left out
    portraitPill1: "",
    portraitPill2: "",
    portraitPill3: "",
    ccdLabel: "My CCD camera with my photos. Use the arrow keys to flip through them.",
    ccdRole: "photo viewer",
    ccdPrev: "Previous photo",
    ccdNext: "Next photo",
    ccdPosition: "Photo {n} of {total}",
    ccdNoPhotos: "No photos yet",
    exploreLabel: "Characters in the picture",
    exploreHint: "Hover over a character or tap one to meet them.",
    onThisPage: "On this page",

    close: "Close",
    video: "Video",

    contactTitle: "Say hi",
    contactText: "Questions about a project, feedback, or just want to talk about music or games? Write me, I'd be happy to hear from you.",
    builtWith: "Built with React + Vite and designed with Figma",
}

type Dict = typeof en

const de: Dict = {
    pageTitle: "Tristan Evans · Portfolio",
    skip: "Zum Inhalt springen",
    navLabel: "Hauptnavigation",
    homeLink: "Tristan Evans, Startseite",
    langLabel: "Sprache",
    navWork: "Projekte",
    navAbout: "Über mich",
    navContact: "Hallo sagen",

    kicker: "Applikationsentwickler in Ausbildung",
    heroHi: "Hallo, ich bin Tristan",
    heroHello: "Hey, ich bin Tristan! Ich mache eine Lehre als Entwickler, und in meiner Freizeit mache ich Musik, Zeichnungen und kleine Games",
    heroNote: "Was ich als Nächstes lernen will: wie Code, Bilder und Ton zusammen für die Menschen funktionieren, die sie benutzen.",
    heroPanel1: "Ich spiele Schlagzeug und nehme Musik auf.",
    heroPanel2: "Ich zeichne im chaotischen Zine- und Collage-Stil.",
    heroPanel3: "Ich mache Pixel-Art-Games.",
    heroLead:
        "Unter der Woche entwickle ich Webanwendungen, in meiner Freizeit Games und Musik. Zurzeit mache ich meine Lehre bei der [Worldline Schweiz AG](https://worldline.com/en-ch/home) und die Berufsschule an der [TBZ Zürich](https://tbz.ch/).",
    heroDesignIntro:
        "Ich bin Tristan, angehender Applikationsentwickler. Neben der Arbeit mache ich Pixel-Art-Games, nehme Musik auf und zeichne im Zine- und Collage-Stil. Am meisten interessiert mich der Moment, in dem Code, Bild und Ton auf die Person treffen, die sie benutzt.",
    viewWork: "Schau, was ich gemacht habe",
    heroPanel1Alt: "Tristan spielt in einem dunklen Zimmer auf seinem E-Drum-Set, neben den Becken ein aufgeklappter Laptop",
    heroPanel2Alt: "",
    heroPanel3Alt: "",
    beatHint: "Mindestens 4 Mal tippen, um das Tempo zu sehen.",
    beatResult: "Dein Tempo: {bpm} BPM",

    workTitle: "Was ich bisher gemacht habe",
    statusWip: "In Arbeit",
    draft: "Entwurf · nicht live",

    allWork: "Alle Arbeiten",
    moreWork: "Weitere Arbeiten",
    previous: "Vorherige",
    next: "Nächste",
    notFound: "Projekt nicht gefunden",
    year: "Jahr",
    role: "Rolle",
    section_idea: "Idee",
    section_process: "Prozess",
    section_outcome: "Ergebnis",
    section_people: "Menschen",
    section_reflection: "Reflexion",
    fullRes: "Volle Auflösung ↗",
    openImage: "Bild öffnen",
    prevImage: "Vorheriges Bild",
    nextImage: "Nächstes Bild",

    aboutTitle: "Ein bisschen über mich",
    aboutText:
        "Ich baue gerne Dinge, die zu meinen Interessen passen. Bei der Arbeit sind das Webanwendungen und Backend-Code, zu Hause Indie Games, eigene Songs und das Medienprojekt, das mich gerade begeistert.",
    skillsTitle: "Tools, die ich bisher benutzt habe",
    githubLink: "Mehr Code auf GitHub ↗",
    portraitAlt: "Tristan, freigestelltes Porträt ab den Schultern",
    portraitPillsLabel: "Kurz über mich",
    portraitPill1: "",
    portraitPill2: "",
    portraitPill3: "",
    ccdLabel: "Meine CCD-Kamera mit meinen Fotos. Mit den Pfeiltasten blättern.",
    ccdRole: "Fotobetrachter",
    ccdPrev: "Vorheriges Foto",
    ccdNext: "Nächstes Foto",
    ccdPosition: "Foto {n} von {total}",
    ccdNoPhotos: "Noch keine Fotos",
    exploreLabel: "Figuren im Bild",
    exploreHint: "Fahr mit der Maus über eine Figur oder tippe sie an.",
    onThisPage: "Auf dieser Seite",

    close: "Schliessen",
    video: "Video",

    contactTitle: "Sag hallo",
    contactText: "Fragen zu einem Projekt, Feedback oder einfach Lust, über Musik oder Games zu reden? Schreib mir, ich freue mich.",
    builtWith: "Erstellt mit React + Vite",
}

const dictionaries: Record<Lang, Dict> = { en, de }

/* ---------- context ---------- */

const STORAGE_KEY = "lang"

function initialLang(): Lang {
    try {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (saved === "en" || saved === "de") return saved
    } catch {
        // storage unavailable
    }
    return navigator.language?.toLowerCase().startsWith("de") ? "de" : "en"
}

type LangContextValue = {
    lang: Lang
    setLang: (lang: Lang) => void
    /** Interface text by key. */
    t: (key: keyof Dict) => string
    /** Pick the right language from a Localized value. */
    tx: (text: Localized) => string
}

const LangContext = createContext<LangContextValue | null>(null)

export function LangProvider({ children }: { children: ReactNode }) {
    const [lang, setLang] = useState<Lang>(initialLang)

    useEffect(() => {
        document.documentElement.lang = lang
        try {
            localStorage.setItem(STORAGE_KEY, lang)
        } catch {
            // storage unavailable
        }
    }, [lang])

    const value: LangContextValue = {
        lang,
        setLang,
        t: (key) => dictionaries[lang][key],
        tx: (text) => pick(text, lang),
    }

    return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
    const ctx = useContext(LangContext)
    if (!ctx) throw new Error("useLang must be used inside <LangProvider>")
    return ctx
}