import type { Project } from "../types"

// Media for this project goes in public/work/mapvent/
// Used to be called Zuri Tonight (old link #/work/zuri-tonight redirects here, see router.ts)
// Decisions + tap counts come from the app repo (README.md, docs/process.md)
const mapvent: Project = {
    id: "mapvent",
    title: "Mapvent",
    type: { en: "Web app · Interaction design", de: "Web-App · Interaction Design" },
    context: { en: "Free time", de: "Freizeit" },
    summary: {
        en: "A small map app for Zürich: public transport directions, your own calendar events, and Zürich's events on the side.",
        de: "Eine kleine Karten-App für Zürich: ÖV-Verbindungen, deine eigenen Kalender-Termine und Events in Zürich nebenbei.",
    },
    question: {
        en: "How do I get to an event without leaving the map?",
        de: "Wie komme ich zu einem Event, ohne die Karte zu verlassen?",
    },
    todo: "TODO: process moment for the opener question: \"Wie finde ich heute Abend etwas, das zu mir passt?\"",
    signals: ["screen"],
    forWhom: "TODO: who is it for, besides you?",
    testedWith: "TODO: who did you test it with?",
    tools: ["React", "TypeScript", "MapLibre"],
    timeSpan: { en: "Since January 2026", de: "Seit Januar 2026" },
    year: "2026",
    role: { en: "Concept, interaction design, code", de: "Konzept, Interaction Design, Code" },
    status: "wip",
    tags: ["PWA", { en: "Maps", de: "Karten" }, { en: "Open data", de: "Offene Daten" }],
    thumbnail: {
        src: "/work/mapvent/cover.png",
        alt: { en: "Mapvent app icon: a white map pin on rust red", de: "Mapvent-App-Icon: eine weisse Kartennadel auf Rostrot" },
        width: 512,
        height: 512,
    },
    hero: {
        type: "image",
        src: "/work/mapvent/cover.png",
        alt: { en: "Mapvent app icon: a white map pin on rust red", de: "Mapvent-App-Icon: eine weisse Kartennadel auf Rostrot" },
        width: 512,
        height: 512,
        // TODO: replace with a big screenshot or a short screen recording (with a poster image)
        caption: { en: "The app icon.", de: "Das App-Icon." },
    },
    links: [
        { label: { en: "Open the app", de: "App öffnen" }, url: "https://insightfulguy.github.io/mapvent/" },
        { label: "GitHub", url: "https://github.com/InsightfulGuy/mapvent" },
    ],

    idea: {
        text: [
            {
                en: "Mapvent is a small Google Maps replacement for Zürich: a map with public transport directions, my own calendar events, and Zürich's events on the side. It also leaves out a lot of the ==clutter that's usually on there==, which tends to annoy me a bit.",
                de: "Mapvent ist ein kleiner Google-Maps-Ersatz für Zürich: eine Karte mit ÖV-Verbindungen, meinen eigenen Kalender-Terminen und Events in Zürich nebenbei. Dabei fällt auch viel ==Kram weg, der sonst drauf ist== und mich meistens etwas nervt.",
            },
        ],
        quote: {
            kicker: { en: "The main path is short", de: "Der wichtigste Weg ist kurz" },
            text: {
                en: "Tap a pin, tap “How to get there”, and you see the connections.",
                de: "Pin antippen, «Wie komme ich hin?» antippen, und man sieht die Verbindungen.",
            },
            note: { en: "Two taps. The other main tasks are just as short:", de: "Zwei Taps. Die anderen wichtigen Aufgaben sind genauso kurz:" },
        },
        points: {
            title: { en: "Taps for the main tasks", de: "Taps für die wichtigsten Aufgaben" },
            items: [
                {
                    title: { en: "Tonight's events near me: 2 taps", de: "Heute Abend in der Nähe: 2 Taps" },
                    text: { en: "Near me → Allow. “Tonight” is the default", de: "In der Nähe → Erlauben. «Heute Abend» ist voreingestellt" },
                },
                {
                    title: { en: "Free music this weekend: 3 taps", de: "Gratis-Musik am Wochenende: 3 Taps" },
                    text: { en: "This weekend → Free → Music", de: "Dieses Wochenende → Gratis → Musik" },
                },
                {
                    title: { en: "Details and connections: 2 taps", de: "Details und Verbindungen: 2 Taps" },
                    text: { en: "Pin → How to get there", de: "Pin → Wie komme ich hin?" },
                },
                {
                    title: { en: "Add to My evening: 1–2 taps", de: "Zu «Mein Abend» hinzufügen: 1–2 Taps" },
                    text: { en: "Pin → Add on the map, + in the list", de: "Pin → Hinzufügen auf der Karte, + in der Liste" },
                },
                {
                    title: { en: "Save a venue: 2 taps", de: "Ort speichern: 2 Taps" },
                    text: { en: "Pin → Save venue", de: "Pin → Ort speichern" },
                },
            ],
        },
    },

    research: {
        text: ["TODO: who did you talk to or watch, and what did you learn? Keep quotes anonymous."],
    },

    process: {
        media: [{ type: "slot", label: "One early sketch (paper or first screen)" }],
        text: [
            {
                en: "I started working on this in January 2026, back then as “Zuri Tonight”, and only made it public now.",
                de: "Ich habe im Januar 2026 damit angefangen, damals noch als «Zuri Tonight», und es erst jetzt öffentlich gemacht.",
            },
            // placeholders: only visible in `npm run dev`, hidden on the live site
            "TODO (example, Jan 2026): how it started. What annoyed you, what was the first note or sketch? Add a photo or scan.",
            "TODO (example, spring 2026): the first working version as Zuri Tonight. What could it do, what did it look like? Add an early screenshot.",
            "TODO (example, summer 2026): something you changed after using it yourself or showing it to someone. Before/after screenshots.",
            "TODO (example, autumn 2026): the switch to a map app: MapLibre instead of Leaflet, directions inside the app, calendar events. What made you change direction?",
            {
                en: "“How to get there” used to open Google Maps, which ==threw people out of the app==. Now the connections come from open Swiss timetable data, right inside the app. Nothing is sent before you tap, and your position is rounded to about 100 m.",
                de: "«Wie komme ich hin?» hat früher Google Maps geöffnet und die Leute damit ==aus der App geworfen==. Jetzt kommen die Verbindungen aus offenen Schweizer Fahrplandaten, direkt in der App. Vor dem Tippen wird nichts gesendet, und dein Standort wird auf etwa 100 m gerundet.",
            },
            {
                en: "A web app can't read the phone's calendar, and Google Calendar feeds can't be fetched from a browser. So instead of syncing, you ==share an event from your calendar app to Mapvent==. No server needed.",
                de: "Eine Web-App kann den Kalender auf dem Handy nicht lesen, und Google-Kalender-Feeds lassen sich nicht aus dem Browser abrufen. Darum synchronisiert Mapvent nichts: Man ==teilt einen Termin aus der Kalender-App an Mapvent==. Dafür braucht es keinen Server.",
            },
            {
                en: "Finding places had its own bugs: “Seestrasse 395” first matched ==a petrol station called “Seestrasse”, 1.7 km away==. Now text with a number in it is looked up as an address first.",
                de: "Auch das Finden von Orten hatte seine Fehler: «Seestrasse 395» hat zuerst ==eine Tankstelle namens «Seestrasse» gefunden, 1,7 km entfernt==. Jetzt wird Text mit einer Zahl darin zuerst als Adresse gesucht.",
            },
            {
                en: "The map is MapLibre GL (it replaced Leaflet), with tiles from OpenFreeMap: OpenStreetMap data, no API key. Timetables come from transport.opendata.ch.",
                de: "Die Karte ist MapLibre GL (statt Leaflet), mit Kacheln von OpenFreeMap: OpenStreetMap-Daten, ohne API-Key. Die Fahrpläne kommen von transport.opendata.ch.",
            },
            {
                en: "It became ==more of a map app than an events list==, so I renamed it from Zuri Tonight to Mapvent.",
                de: "Es wurde ==mehr eine Karten-App als eine Event-Liste==, darum habe ich es von Zuri Tonight in Mapvent umbenannt.",
            },
        ],
        points: {
            title: { en: "Small decisions", de: "Kleine Entscheidungen" },
            items: [
                {
                    title: { en: "Unknown is not no", de: "Unbekannt heisst nicht nein" },
                    text: {
                        en: "Step-free only shows events known to be step-free, and says how many were hidden because access is unknown.",
                        de: "«Stufenlos» zeigt nur Events, die sicher stufenlos sind, und sagt, wie viele ausgeblendet wurden, weil der Zugang unbekannt ist.",
                    },
                },
                {
                    title: { en: "Explain before asking", de: "Erst erklären, dann fragen" },
                    text: {
                        en: "A short screen comes before the browser's notification prompt, with a “Not now” that doesn't use up that one-shot prompt.",
                        de: "Vor der Benachrichtigungs-Abfrage des Browsers kommt ein kurzer Screen, mit einem «Jetzt nicht», das die einmalige Abfrage nicht verbraucht.",
                    },
                },
                {
                    title: { en: "One pin colour, icons for categories", de: "Eine Pin-Farbe, Icons für Kategorien" },
                    text: {
                        en: "A calmer map that doesn't depend on colour (colour blindness, dark mode).",
                        de: "Eine ruhigere Karte, die nicht von Farbe abhängt (Farbenblindheit, Dark Mode).",
                    },
                },
                {
                    title: { en: "One pin per venue", de: "Ein Pin pro Ort" },
                    text: {
                        en: "Two events at the same place used to stack exactly on top of each other. Now it's one pin with a number.",
                        de: "Zwei Events am selben Ort lagen genau übereinander. Jetzt ist es ein Pin mit einer Zahl.",
                    },
                },
                {
                    title: { en: "Demo dates roll with the week", de: "Demo-Daten wandern mit der Woche" },
                    text: {
                        en: "People might open the link weeks later, and fixed dates would show an empty app.",
                        de: "Leute öffnen den Link vielleicht Wochen später, und feste Daten würden eine leere App zeigen.",
                    },
                },
            ],
        },
    },

    outcome: {
        text: [
            {
                en: "All Zürich events are ==invented demo data==, and the app says so with a “Demo data” label. The demo week moves along with the current week, so there's always something on tonight.",
                de: "Alle Events in Zürich sind ==erfundene Demo-Daten==, und die App zeigt das mit einem «Demo-Daten»-Label. Die Demo-Woche wandert mit der aktuellen Woche mit, darum ist heute Abend immer etwas los.",
            },
            {
                en: "I look at calm, readable design more closely in [another project](#/work/different-minds).",
                de: "Mit ruhigem, gut lesbarem Design beschäftige ich mich in [einem anderen Projekt](#/work/different-minds) genauer.",
            },
        ],
        points: {
            title: { en: "What it can do", de: "Was sie kann" },
            items: [
                {
                    title: { en: "Map and list", de: "Karte und Liste" },
                    text: {
                        en: "Tilt, 3D buildings and pins that fly into view. The list shows the same events with the same filters. Now, tonight, this weekend or a date.",
                        de: "Neigung, 3D-Gebäude und Pins, die ins Bild fliegen. Die Liste zeigt dieselben Events mit denselben Filtern. Jetzt, heute Abend, dieses Wochenende oder ein Datum.",
                    },
                },
                {
                    title: { en: "Directions inside the app", de: "Verbindungen in der App" },
                    text: {
                        en: "Times, changes, lines (S2, Tram 4…), walking time, platform and delays. Arrive on time or 5, 10 or 15 minutes early. No Google, no account.",
                        de: "Zeiten, Umstiege, Linien (S2, Tram 4 …), Fussweg, Gleis und Verspätungen. Pünktlich ankommen oder 5, 10 oder 15 Minuten früher. Ohne Google, ohne Konto.",
                    },
                },
                {
                    title: { en: "My evening", de: "Mein Abend" },
                    text: {
                        en: "Shows the route between your planned events on the map and can fly through it.",
                        de: "Zeigt die Route zwischen deinen geplanten Events auf der Karte und kann sie abfliegen.",
                    },
                },
                {
                    title: { en: "Your calendar events", de: "Deine Kalender-Termine" },
                    text: {
                        en: "Share one from your calendar app (Android, installed app) or import an .ics file. It becomes its own pin with directions. Only the location text is looked up online.",
                        de: "Teil einen aus deiner Kalender-App (Android, installierte App) oder importier eine .ics-Datei. Er wird zu einem eigenen Pin mit Verbindungen. Nur der Ortstext wird online gesucht.",
                    },
                },
                {
                    title: { en: "Installable and accessible", de: "Installierbar und barrierearm" },
                    text: {
                        en: "The list works offline, light and dark mode, keyboard and screen reader, respects reduced motion.",
                        de: "Die Liste funktioniert offline, heller und dunkler Modus, Tastatur und Screenreader, respektiert «Bewegung reduzieren».",
                    },
                },
            ],
        },
        media: [
            {
                type: "embed",
                src: "https://insightfulguy.github.io/mapvent/",
                title: { en: "Mapvent, live demo", de: "Mapvent, Live-Demo" },
                caption: { en: "This is the real app. You can use it right here.", de: "Das ist die echte App. Du kannst sie direkt hier benutzen." },
                aspectRatio: "4 / 3",
            },
            // phone screenshots: a process strip under the live demo
            { type: "slot", label: "Phone screenshot: the map" },
            { type: "slot", label: "Phone screenshot: the detail sheet" },
            { type: "slot", label: "Phone screenshot: directions" },
            { type: "slot", label: "Phone screenshot: My evening" },
        ],
    },

    testing: {
        text: [
            {
                en: "Earlier test fixes still hold: the sport icon looked like a “no entry” sign on the map (now it's a dumbbell), the fourth filter didn't fit on small phones, and keyboard users lost their place after closing a detail view.",
                de: "Frühere Fixes aus Tests gelten weiterhin: Das Sport-Icon sah auf der Karte wie ein Fahrverbot aus (jetzt ist es eine Hantel), der vierte Filter passte nicht auf kleine Handys, und mit der Tastatur verlor man nach dem Schliessen einer Detailansicht seine Position.",
            },
            "TODO: who tested it and how, and what they did that surprised you.",
        ],
        // one round: fill in who / what they did / what you changed (hidden online while it's all TODO)
        rounds: [
            {
                who: "TODO: who tested it? e.g. P1, or 3 friends",
                did: "TODO: what did they try, and what happened?",
                changed: "TODO: what did you change afterwards? Add a before/after.",
            },
        ],
    },

    reflection: {
        text: ["TODO: what worked, what didn't, what would you do differently?"],
    },
}

export default mapvent
