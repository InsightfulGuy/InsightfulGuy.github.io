import type { Project } from "../types"

// Media for this project goes in public/work/media-library/
// The web version of the whole app lives in public/media-library/ (Media_library repo: npm run build:web, then copy dist-web/)
// The old one-file BPM extractor (public/work/media-library/app/index.html) is still the embed further down
const mediaLibrary: Project = {
    id: "media-library",
    title: { en: "My personal Media Library", de: "Meine persönliche Mediathek" },
    type: { en: "Software · Sound", de: "Software · Sound" },
    context: { en: "Apprenticeship/free time", de: "Lehre/Freizeit" },
    summary: {
        en: "A media library that displays, plays and reads the metadata of my songs, with a built-in BPM extractor (beats per minute).",
        de: "Eine Mediathek, die meine Songs anzeigt, abspielt und ihre Metadaten ausliest, mit eingebautem BPM-Extractor (Beats pro Minute).",
    },
    question: {
        en: "How do I find the exact tempo of a song I only know by feel?",
        de: "Wie finde ich das genaue Tempo eines Songs, den ich nur nach Gefühl kenne?",
    },
    signals: ["screen", "sound"],
    // The songs, artists and covers in the screenshots are made up, so no real music or cover art is shown.
    thumbnail: {
        src: "/work/media-library/cover.webp",
        alt: {
            en: "The albums page of the Media Library app: colourful paper-cut covers on black",
            de: "Die Album-Seite der Mediathek-App: bunte Cover aus Papierschnipseln auf Schwarz",
        },
        width: 1600,
        height: 900,
    },
    // Later: could be a real photo, e.g. the app open next to my drum kit
    hero: {
        type: "image",
        src: "/work/media-library/app-albums.webp",
        alt: {
            en: "The albums page of the Media Library app: five colourful paper-cut covers on black, with the player and the waveform of the current song at the bottom",
            de: "Die Album-Seite der Mediathek-App: fünf bunte Cover aus Papierschnipseln auf Schwarz, unten der Player mit der Wellenform des aktuellen Songs",
        },
        width: 1600,
        height: 1067,
        caption: {
            en: "The app today. The songs and covers in these pictures are made up for the demo.",
            de: "Die App heute. Die Songs und Covers auf diesen Bildern sind für die Demo erfunden.",
        },
    },
    forWhom: {
        en: "Me, and anyone who wants to practise drums to their own songs",
        de: "Für mich und alle, die zu ihren eigenen Songs Schlagzeug üben wollen",
    },
    testedWith: "TODO: who did you test it with?",
    tools: ["Python", "librosa", "JavaScript", "React", "TypeScript", "Rust", "Tauri", "SQLite"],
    year: "2026",
    timeSpan: { en: "Since March 2026", de: "Seit März 2026" },
    purpose: { en: "Finding songs to practise drums to", de: "Songs zum Schlagzeugüben finden" },
    tags: ["Audio"],
    // DRAFT – Tristan to confirm
    thread: {
        en: "Finding the tempo a song feels like, not just the one a computer measures.",
        de: "Das Tempo finden, das ein Song hat, nicht nur das, was ein Computer misst.",
    },
    links: [
        { label: "GitHub", url: "https://github.com/InsightfulGuy/Media_library" },
        {
            // DRAFT – Tristan to confirm; was: { en: "Open BPM Webpage-Version Extractor", de: "BPM-Extractor Web-Version öffnen" }, url: "/work/media-library/app/index.html"
            label: { en: "Try the app in the browser", de: "App im Browser ausprobieren" },
            url: "/media-library/",
        },
    ],

    idea: {
        text: [
            {
                en: "I play the drums, and I usually find the tempo of a song by feeling and ear, not the exact BPM. I wanted to know the exact tempo of my songs and samples without opening each file in a separate program.",
                de: "Ich spiele Schlagzeug und finde das Tempo eines Songs normalerweise nach Gefühl und Gehör, nicht das genaue BPM. Ich wollte das genaue Tempo meiner Songs und Samples kennen, ohne jede Datei in einem separaten Programm zu öffnen.",
            },
        ],
    },

    process: {
        media: [
            {
                type: "compare",
                before: {
                    src: "/work/media-library/version-python.webp",
                    alt: {
                        en: "A plain technical page titled Local Media Library with two entries, /health and /bpm",
                        de: "Eine schlichte technische Seite mit dem Titel Local Media Library und zwei Einträgen, /health und /bpm",
                    },
                    width: 1200,
                    height: 800,
                },
                after: {
                    src: "/work/media-library/version-browser.webp",
                    alt: {
                        en: "The BPM Extractor in the browser: a box to drop songs into, below it three drum loops with 92, 124 and 146 BPM",
                        de: "Der BPM-Extractor im Browser: ein Feld, um Songs hineinzuziehen, darunter drei Drumloops mit 92, 124 und 146 BPM",
                    },
                    width: 1200,
                    height: 800,
                },
                beforeLabel: { en: "1. Python tool", de: "1. Python-Tool" },
                afterLabel: { en: "2. Browser version", de: "2. Browser-Version" },
                caption: {
                    en: "The first version was only a server with a test page. The second one anyone can use.",
                    de: "Die erste Version war nur ein Server mit einer Testseite. Die zweite können alle benutzen.",
                },
            },
            {
                type: "annotated",
                src: "/work/media-library/app-tempo.webp",
                alt: {
                    en: "The song list of the app, filtered to 110 to 140 BPM and sorted by tempo. Five songs are left, “Warm Up” with 118 BPM is playing.",
                    de: "Die Songliste der App, gefiltert auf 110 bis 140 BPM und nach Tempo sortiert. Fünf Songs bleiben übrig, «Warm Up» mit 118 BPM läuft.",
                },
                width: 1800,
                height: 1200,
                labels: [
                    { x: 43, y: 27.3, text: { en: "Only show songs in this tempo", de: "Nur Songs in diesem Tempo" } },
                    { x: 40, y: 47.2, text: { en: "Playing", de: "Läuft" } },
                    { x: 70, y: 76, text: { en: "The app measures the tempo", de: "Das Tempo misst die App" } },
                    { x: 30, y: 86, text: { en: "Loud and quiet parts, click to jump", de: "Laute und leise Stellen, Klick zum Springen" } },
                ],
                caption: {
                    en: "3. The app: every song between 110 and 140 BPM, slowest first.",
                    de: "3. Die App: alle Songs zwischen 110 und 140 BPM, der langsamste zuerst.",
                },
            },
        ],
        text: [
            "TODO: process moment: a caption here, \"117 statt 106 BPM bei Nirvana\".",
            {
                en: "It started as a Python tool (FastAPI and SQLite) for my music library. For the BPM I used the librosa library: find the hits in the song, check at which gap they repeat, and place the beats.",
                de: "Angefangen hat es als Python-Tool (FastAPI und SQLite) für meine Musiksammlung. Für das BPM habe ich die Library librosa benutzt: die Schläge im Song finden, schauen, in welchem Abstand sie sich wiederholen, und die Beats setzen.",
            },
            {
                en: "Then I made a version that runs in the browser, so anyone can try it right here without installing anything.",
                de: "Danach habe ich eine Version gebaut, die im Browser läuft, damit alle sie direkt hier ausprobieren können, ohne etwas zu installieren.",
            },
            // DRAFT – Tristan to confirm, especially who did what
            {
                en: "For my whole library I wanted something I can open with one click, without starting a server first. So it became a real app, with the tempo right next to every song. I decided what it should do and look like, and Claude (an AI) wrote a big part of the code.",
                de: "Für meine ganze Sammlung wollte ich etwas, das ich mit einem Klick öffnen kann, ohne zuerst einen Server zu starten. Also wurde es eine richtige App, mit dem Tempo direkt neben jedem Song. Ich habe entschieden, was sie können und wie sie aussehen soll, und Claude (eine KI) hat einen grossen Teil des Codes geschrieben.",
            },
        ],
    },

    outcome: {
        text: [
            // DRAFT – Tristan to confirm. Update once it has run on my own phone.
            {
                en: "The app runs on Linux and Android. The phone version is new, so far it has only run on a simulated phone. It also still gets some songs wrong: a fast one with 172 BPM came out as 86, exactly half.",
                de: "Die App läuft auf Linux und Android. Die Handy-Version ist neu und lief bisher nur auf einem simulierten Handy. Bei manchen Songs liegt sie auch noch falsch: Aus einem schnellen mit 172 BPM wurden 86, genau die Hälfte.",
            },
            {
                en: "There is also a simple version that runs right in the browser: drop in some songs (or hit “Try demo loops”) and it finds the BPM. Nothing gets uploaded, everything stays on your device.",
                de: "Dazu gibt es eine einfache Version, die direkt im Browser läuft: Zieh ein paar Songs rein (oder klick auf «Demo-Loops testen») und sie findet das BPM. Nichts wird hochgeladen, alles bleibt auf deinem Gerät.",
            },
        ],
        media: [
            {
                type: "image",
                src: "/work/media-library/app-phone.webp",
                alt: {
                    en: "Two phone screens next to each other: the song list filtered by tempo, and the album covers",
                    de: "Zwei Handy-Bildschirme nebeneinander: die nach Tempo gefilterte Songliste und die Album-Covers",
                },
                width: 1600,
                height: 1000,
                caption: {
                    en: "On the phone, the player and the menu are at the bottom, where the thumb is.",
                    de: "Auf dem Handy sind Player und Menü unten, dort wo der Daumen ist.",
                },
            },
            {
                type: "embed",
                src: "/work/media-library/app/index.html",
                title: { en: "BPM Extractor, browser version", de: "BPM-Extractor, Browser-Version" },
                aspectRatio: "16 / 10",
                caption: { en: "Try it: drop in a song or use the demo loops.", de: "Probier's aus: Zieh einen Song rein oder nimm die Demo-Loops." },
            },
            { type: "slot", label: "Real photo: the phone or laptop at my drum kit, with a song's tempo on the screen" },
        ],
    },

    testing: {
        media: [
            {
                type: "compare",
                before: {
                    src: "/work/media-library/wheel-106.svg",
                    alt: { en: "Tempo wheel at 106 BPM: the dots are scattered all around the circle", de: "Tempo-Rad bei 106 BPM: Die Punkte sind rund um den Kreis verstreut" },
                    width: 640,
                    height: 640,
                },
                after: {
                    src: "/work/media-library/wheel-117.svg",
                    alt: { en: "Tempo wheel at 117 BPM: all dots sit in one line at the top", de: "Tempo-Rad bei 117 BPM: Alle Punkte liegen oben auf einer Linie" },
                    width: 640,
                    height: 640,
                },
                beforeLabel: { en: "106 BPM: wrong", de: "106 BPM: falsch" },
                afterLabel: { en: "117 BPM: right", de: "117 BPM: richtig" },
                caption: {
                    en: "The tempo wheel, drawn with a simple 117 BPM beat. Every dot is a hit, one lap is one beat.",
                    de: "Das Tempo-Rad, gezeichnet mit einem einfachen Beat mit 117 BPM. Jeder Punkt ist ein Schlag, eine Runde ist ein Beat.",
                },
            },
        ],
        text: [
            {
                en: "Testing it with a real song broke it. “Smells Like Teen Spirit” is officially 117 BPM, my tool said 106. In a dense rock mix it skipped a lot of beats, and the skipped ones dragged the tempo down. So I changed the method to a “tempo wheel”: wrap the song around a circle where one lap is one beat. At the right tempo all the hits stack up in the same spot, at a wrong one they smear around the circle. It also measures every 20 seconds separately, because a real drummer speeds up: Nirvana: Smells Like Teen Spirit for example goes from about 116 to 118. Now it says 117.",
                de: "Beim Test mit einem echten Song ist es kaputtgegangen. «Smells Like Teen Spirit» hat offiziell 117 BPM, mein Tool sagte 106. In einem dichten Rock-Mix hat es viele Beats übersprungen, und die übersprungenen haben das Tempo nach unten gezogen. Also habe ich die Methode zu einem «Tempo-Rad» geändert: Man wickelt den Song um einen Kreis, bei dem eine Runde ein Beat ist. Beim richtigen Tempo stapeln sich alle Schläge an derselben Stelle, bei einem falschen verschmieren sie rund um den Kreis. Ausserdem misst es alle 20 Sekunden einzeln, weil ein echter Drummer schneller wird: Nirvana: Smells like Teen Spirit zum Beispiel geht von etwa 116 auf 118. Jetzt sagt es 117.",
            },
            "TODO: did other people try it? What did they do, and what did you change?",
        ],
    },

    reflection: {
        text: ["TODO: what worked, what didn't, what would you do differently?"],
    },
}

export default mediaLibrary