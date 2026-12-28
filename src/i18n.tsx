import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

export type Lang = "en" | "de"
// DE first: the reviewers read German. Order of the switch too.
export const LANGS: Lang[] = ["de", "en"]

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
    calmMode: "Calm mode",
    calmHint: "Less movement, straight pictures instead of tilted ones, plainer pages. Easier to read if you get distracted easily.",
    calmWhy: "Why? → Different Minds",
    navContents: "Contents",
    navWork: "Projects",
    navAbout: "About me",
    navContact: "Say hi",

    kicker: "IT apprentice",
    heroHi: "Hi, I'm Tristan",
    coverLine: "Interaction Design Portfolio · games, music, apps and zines",
    coverKicker: "Interaction Design Portfolio",
    topicLabel: "I make",
    topic_music: "Music",
    topic_games: "Games",
    topic_apps: "Apps",
    topic_zines: "Zines",
    topicCaption_music: "I play drums and record music",
    topicCaption_games: "I make games, right now Mergers & Misfits",
    topicCaption_apps: "I build apps, like Mapvent, a map app for Zürich",
    topicCaption_zines: "I draw, collage and design in a messy zine style",
    topicAlt_music: "Tristan playing his electronic drum kit in a dark room, a laptop open next to the cymbals",
    topicAlt_games: "Cover collage of my game Mergers & Misfits",
    topicAlt_apps: "Mapvent app icon: a white map pin on rust red",
    topicAlt_zines: "Pencil sketch for an album cover: two faces looking at each other",
    topicProject: "See the project",
    // drafts from your own texts on the site; change anything that doesn't sound like you
    // DRAFT – Tristan to confirm (About page, under aboutText. Leave it "" to hide it.)
    aboutThread:
        "I play drums, read comics and write code, and I keep noticing how things look, sound and feel together. That's what I want to learn to design for other people.",
    heroHello: "Hey, I'm Tristan. I'm doing an IT apprenticeship. Outside of work I make games, record music, and draw, collage and design in a messy zine style",
    heroInterest: "What interests me most is the moment where code, image and sound meet the person using them.",
    heroNote: "What I want to learn next: how code, pictures and sound can work together for the people who use them.",
    // hero comic panels: drafts from heroDesignIntro, rewrite them in your own words
    heroPanel1: "I play drums and record music",
    heroPanel2: "I draw, collage and design in a messy zine style",
    heroPanel3: "I make games for fun",
    heroLead:
        "I do programming tasks/study during the week and games + music in my free time. Currently doing my apprenticeship at [Worldline Schweiz AG](https://worldline.com/en-ch/home) and my Berufsschule at [TBZ](https://tbz.ch/).",
    heroDesignIntro:
        "I’m Tristan. I'm doing an IT apprenticeship. Outside of work I make pixel-art games, record music, and draw, collage and design in a messy zine style. What interests me most is the moment where code, image and sound meet the person using them.",
    viewWork: "My Projects",
    heroPanel1Alt: "Tristan playing his electronic drum kit in a dark room, a laptop open next to the cymbals",
    // describe the drawing / screenshot here once you add them
    heroPanel2Alt: "Pencil sketch for an album cover: two faces looking at each other",
    heroPanel3Alt: "Cover art of my game Mergers & Misfits",
    beatHint: "Tap at least 4 times to see the tempo.",
    beatResult: "Your tempo: {bpm} BPM",

    contentsTitle: "Table of contents",
    workTitle: "Stuff I've made so far",
    statusWip: "Work in progress",
    draft: "Draft · not on live site",

    /* "How I work" was taken off the homepage (2026-12-26). The texts, kept for later:
    howTitle: "How I work",
    step1: "Ask", step1Text: "I start with a question about people, not with a feature.",
    step2: "Talk to people", step2Text: "I listen to what they worry about and what annoys them.",
    step3: "Sketch & prototype", step3Text: "First on paper, then something rough you can try.",
    step4: "Test", step4Text: "I test my work with people who read and think differently than I do.", (TODO: confirm)
        earlier step 4: "I try it with something real, like a song that breaks my tool."
    step5: "Change", step5Text: "What breaks gets changed, even if I liked it."
    */

    signalsLabel: "What this project is made of",
    signal_people: "People",
    signal_physical: "Physical",
    signal_screen: "Screen",
    signal_sound: "Sound",

    glanceTitle: "At a glance",
    glanceQuestion: "The question",
    glanceMade: "What I made",
    glanceFor: "Who it's for",
    glanceTested: "Tested with",
    glanceTools: "Tools",
    glanceTime: "Time",

    aboutMore: "More about me",
    aboutWhy: "TODO: what do you want to study, and why Interaction Design at ZHdK? Write this yourself.",
    cvLink: "My CV (PDF)",
    cvTodo: "TODO: put your CV in public/ and set CV_FILE in src/About.tsx.",
    languagesTitle: "Languages",
    languagesText: "TODO: your languages and how well you speak them.",
    aiTitle: "AI declaration",
    // only shown on the live site once it no longer starts with TODO
    aiText: "TODO: write your AI declaration (ZHdK asks for it). Which AI tools did you use, for which works and which parts (code, texts, translations, pictures)? What did you make yourself?",
    writeMe: "Write me",

    allWork: "All work",
    moreWork: "More work",
    previous: "Previous",
    next: "Next",
    notFound: "Project not found",
    year: "Year",
    role: "Role",
    readingTime: "Reading time",
    readingMinutes: "about {n} min",
    galleryTitle: "Pictures",
    section_idea: "Idea",
    section_testing: "Testing",
    // DRAFT – Tristan to confirm (project page labels)
    pjProcess: "Process",
    pjTested: "Tested",
    pjTime: "Time",
    pjRole: "My role",
    pjTools: "Tools",
    pjTeam: "Team",
    section_process: "Sketches & process",
    section_prototype: "Prototype",
    section_outcome: "Outcome",
    section_research: "Research & people",
    // DRAFT – Tristan to confirm
    section_reflection: "What I learned", // was: "Reflection"
    fullRes: "Full resolution ↗",
    openImage: "Open image",
    // DRAFT – Tristan to confirm (sounds-like label, read out by screen readers)
    soundsLike: "Sounds like",
    // DRAFT – Tristan to confirm (play button on the album cover)
    playSnippet: "Play a short part of the album",
    pauseSnippet: "Pause",
    prevImage: "Previous image",
    nextImage: "Next image",

    aboutTitle: "A bit about me",
    aboutText:
        "I like building things that line up with my interests. At work that's web apps and backend code; at home it's Indie Games, recording songs and whatever media I'm into at the moment" +
        ". Otherwise I really got into photography and I want to somehow implement it into a project someday :)",
    skillsTitle: "What I work with",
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

    // editorial project pages
    factsLabel: "Facts",
    factQuestion: "Question",
    factPurpose: "Purpose",
    factDuration: "Duration",
    factDate: "Date",
    // DRAFT – Tristan to confirm
    factContext: "Context", // was: "Location"
    factTeam: "Type",
    factRole: "My part",
    factTools: "Tools",
    factTested: "Tested with",
    moreIdea: "More about the idea",
    openApp: "Open the app",
    embedFailed: "The app didn't load here. Open it in a new tab instead.",
    backToIndex: "Back to the index",
    testWho: "Who",
    testDid: "What they did",
    testChanged: "What I changed",
    before: "Before",
    after: "After",
    darkMode: "Dark",
    sketchbookTitle: "Sketchbook",
    sketchbookText: "Pages from my notebooks: drawings, collages and zine pages.",
    indexYear: "Year",

    close: "Close",
    video: "Video",

    // no "say hi" band anymore: the email and GitHub are in the footer
    // was: contactTitle "Say hi", contactText "Questions about a project, feedback, or just want to talk about music or games? Write me, I'd be happy to hear from you.", builtWith "Built with React + Vite and designed with Figma"
    // DRAFT – Tristan to confirm
    homeEnd: "More about me and how I work",
}

type Dict = typeof en

const de: Dict = {
    pageTitle: "Tristan Evans · Portfolio",
    skip: "Zum Inhalt springen",
    navLabel: "Hauptnavigation",
    homeLink: "Tristan Evans, Startseite",
    langLabel: "Sprache",
    calmMode: "Ruhiger Modus",
    calmHint: "Weniger Bewegung, gerade statt schräge Bilder, schlichtere Seiten. Leichter zu lesen, wenn man schnell abgelenkt ist.",
    calmWhy: "Warum? → Different Minds",
    navContents: "Inhalt",
    navWork: "Projekte",
    navAbout: "Über mich",
    navContact: "Hallo sagen",

    kicker: "Informatiker in Ausbildung",
    heroHi: "Hallo, ich bin Tristan",
    coverLine: "Interaction Design Portfolio · Games, Musik, Apps und Zines",
    coverKicker: "Interaction Design Portfolio",
    topicLabel: "Ich mache",
    topic_music: "Musik",
    topic_games: "Games",
    topic_apps: "Apps",
    topic_zines: "Zines",
    topicCaption_music: "Ich spiele Schlagzeug und nehme Musik auf",
    topicCaption_games: "Ich mache Games, gerade Mergers & Misfits",
    topicCaption_apps: "Ich baue Apps, zum Beispiel Mapvent, eine Karten-App für Zürich",
    topicCaption_zines: "Ich zeichne, collagiere und gestalte im chaotischen Zine-Stil",
    topicAlt_music: "Tristan spielt in einem dunklen Zimmer auf seinem E-Drum-Set, neben den Becken ein aufgeklappter Laptop",
    topicAlt_games: "Cover-Collage von meinem Game Mergers & Misfits",
    topicAlt_apps: "Mapvent-App-Icon: eine weisse Kartennadel auf Rostrot",
    topicAlt_zines: "Bleistiftskizze für ein Albumcover: zwei Gesichter schauen sich an",
    topicProject: "Zum Projekt",
    // DRAFT – Tristan to confirm
    aboutThread:
        "Ich spiele Schlagzeug, lese Comics und schreibe Code, und mir fällt immer wieder auf, wie Dinge zusammen aussehen, klingen und sich anfühlen. Genau das will ich lernen, für andere Menschen zu gestalten.",
    heroHello: "Hey, ich bin Tristan und mache eine Informatiklehre. Neben der Arbeit mache ich Games, nehme Musik auf, zeichne, collagiere und gestalte im chaotischen Zine-Stil",
    heroInterest: "Am meisten interessiert mich der Moment, in dem Code, Bild und Ton auf die Person treffen, die sie benutzt.",
    heroNote: "Was ich als Nächstes lernen will: wie Code, Bilder und Ton zusammen für die Menschen funktionieren, die sie benutzen.",
    heroPanel1: "Ich spiele Schlagzeug und nehme Musik auf",
    heroPanel2: "Ich zeichne, collagiere und gestalte im chaotischen Zine-Stil",
    heroPanel3: "Ich mache Games zum Spass",
    heroLead:
        "Unter der Woche entwickle ich Webanwendungen, in meiner Freizeit Games und Musik. Zurzeit mache ich meine Lehre bei der [Worldline Schweiz AG](https://worldline.com/en-ch/home) und die Berufsschule an der [TBZ Zürich](https://tbz.ch/).",
    heroDesignIntro:
        "Ich bin Tristan und mache eine Informatiklehre. Neben der Arbeit mache ich Pixel-Art-Games, nehme Musik auf und zeichne, collagiere und gestalte im chaotischen Zine-Stil. Am meisten interessiert mich der Moment, in dem Code, Bild und Ton auf die Person treffen, die sie benutzt.",
    viewWork: "Meine Projekte",
    heroPanel1Alt: "Tristan spielt in einem dunklen Zimmer auf seinem E-Drum-Set, neben den Becken ein aufgeklappter Laptop",
    heroPanel2Alt: "Bleistiftskizze für ein Albumcover: zwei Gesichter schauen sich an",
    heroPanel3Alt: "Cover-Art von meinem Game Mergers & Misfits",
    beatHint: "Mindestens 4 Mal tippen, um das Tempo zu sehen.",
    beatResult: "Dein Tempo: {bpm} BPM",

    contentsTitle: "Inhaltsverzeichnis",
    workTitle: "Was ich bisher gemacht habe",
    statusWip: "In Arbeit",
    draft: "Entwurf · nicht live",

    /* "So arbeite ich" ist nicht mehr auf der Startseite (26.12.2026). Die Texte, für später:
    howTitle: "So arbeite ich",
    step1: "Fragen", step1Text: "Ich fange mit einer Frage über Menschen an, nicht mit einem Feature.",
    step2: "Mit Leuten reden", step2Text: "Ich höre zu, was sie beschäftigt und was sie nervt.",
    step3: "Skizze & Prototyp", step3Text: "Zuerst auf Papier, dann etwas Grobes zum Ausprobieren.",
    step4: "Testen", step4Text: "Ich teste meine Arbeiten mit Menschen, die anders lesen und denken als ich.", (TODO: bestätigen)
        früherer Schritt 4: "Ich probiere es mit etwas Echtem aus, zum Beispiel mit einem Song, an dem mein Tool scheitert."
    step5: "Ändern", step5Text: "Was nicht funktioniert, wird geändert, auch wenn es mir gefallen hat."
    */

    signalsLabel: "Woraus dieses Projekt besteht",
    signal_people: "Menschen",
    signal_physical: "Physisch",
    signal_screen: "Bildschirm",
    signal_sound: "Ton",

    glanceTitle: "Auf einen Blick",
    glanceQuestion: "Die Frage",
    glanceMade: "Was ich gemacht habe",
    glanceFor: "Für wen",
    glanceTested: "Getestet mit",
    glanceTools: "Tools",
    glanceTime: "Zeitraum",

    aboutMore: "Mehr über mich",
    aboutWhy: "TODO: Was willst du studieren, und warum Interaction Design an der ZHdK? Schreib das selbst.",
    cvLink: "Mein Lebenslauf (PDF)",
    cvTodo: "TODO: Lebenslauf in public/ legen und CV_FILE in src/About.tsx setzen.",
    languagesTitle: "Sprachen",
    languagesText: "TODO: deine Sprachen und wie gut du sie sprichst.",
    aiTitle: "KI-Deklaration",
    aiText: "TODO: KI-Deklaration schreiben (verlangt die ZHdK). Welche KI-Tools hast du für welche Arbeiten und welche Teile benutzt (Code, Texte, Übersetzungen, Bilder)? Was hast du selbst gemacht?",
    writeMe: "Schreib mir",

    allWork: "Alle Arbeiten",
    moreWork: "Weitere Arbeiten",
    previous: "Vorherige",
    next: "Nächste",
    notFound: "Projekt nicht gefunden",
    year: "Jahr",
    role: "Rolle",
    readingTime: "Lesezeit",
    readingMinutes: "etwa {n} Min.",
    galleryTitle: "Bilder",
    section_idea: "Idee",
    section_testing: "Testen",
    // DRAFT – Tristan to confirm
    pjProcess: "Prozess",
    pjTested: "Getestet",
    pjTime: "Zeitraum",
    pjRole: "Meine Rolle",
    pjTools: "Tools",
    pjTeam: "Team",
    section_process: "Skizzen & Prozess",
    section_prototype: "Prototyp",
    section_outcome: "Ergebnis",
    section_research: "Recherche & Menschen",
    // DRAFT – Tristan to confirm
    section_reflection: "Was ich gelernt habe", // war: "Reflexion"
    fullRes: "Volle Auflösung ↗",
    openImage: "Bild öffnen",
    // DRAFT – Tristan to confirm
    soundsLike: "Klingt wie",
    // DRAFT – Tristan to confirm
    playSnippet: "Einen kurzen Teil des Albums abspielen",
    pauseSnippet: "Pause",
    prevImage: "Vorheriges Bild",
    nextImage: "Nächstes Bild",

    aboutTitle: "Ein bisschen über mich",
    aboutText:
        "Ich baue gerne Dinge, die zu meinen Interessen passen. Bei der Arbeit sind das Webanwendungen und Backend-Code, zu Hause Indie Games, eigene Songs und das Medienprojekt, das mich gerade begeistert. Ausserdem hat mich die Fotografie gepackt, und ich will sie irgendwann in ein Projekt einbauen :)",
    skillsTitle: "Womit ich arbeite",
    githubLink: "Mehr Code und mein Programmier-Portfolio auf GitHub ↗",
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

    factsLabel: "Fakten",
    factQuestion: "Frage",
    factPurpose: "Zweck",
    factDuration: "Dauer",
    factDate: "Datum",
    // DRAFT – Tristan to confirm
    factContext: "Kontext", // war: "Ort"
    factTeam: "Art",
    factRole: "Mein Teil",
    factTools: "Tools",
    factTested: "Getestet mit",
    moreIdea: "Mehr zur Idee",
    openApp: "App öffnen",
    embedFailed: "Die App hat hier nicht geladen. Öffne sie stattdessen in einem neuen Tab.",
    backToIndex: "Zurück zum Inhalt",
    testWho: "Wer",
    testDid: "Was sie gemacht haben",
    testChanged: "Was ich geändert habe",
    before: "Vorher",
    after: "Nachher",
    darkMode: "Dunkel",
    sketchbookTitle: "Skizzenbuch",
    sketchbookText: "Seiten aus meinen Notizbüchern: Zeichnungen, Collagen und Zine-Seiten.",
    indexYear: "Jahr",

    close: "Schliessen",
    video: "Video",

    // was: contactTitle "Sag hallo", contactText "Fragen zu einem Projekt, Feedback oder einfach Lust, über Musik oder Games zu reden? Schreib mir, ich freue mich.", builtWith "Erstellt mit React + Vite, gestaltet mit Figma"
    // DRAFT – Tristan to confirm
    homeEnd: "Mehr über mich und wie ich arbeite",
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
    // no choice yet: German, whatever the browser says
    return "de"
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