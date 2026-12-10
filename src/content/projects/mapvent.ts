import type { Project } from "../types"

// Media for this project goes in public/work/mapvent/
// Used to be called Zuri Tonight (old link #/work/zuri-tonight redirects here, see router.ts)
const mapvent: Project = {
    id: "mapvent",
    title: "Mapvent",
    type: { en: "Web app · Interaction design", de: "Web-App · Interaction Design" },
    summary: {
        en: "A small map app for Zürich: public transport directions, your own calendar events, and Zürich's events on the side.",
        de: "Eine kleine Karten-App für Zürich: ÖV-Verbindungen, deine eigenen Kalender-Termine und Events in Zürich nebenbei.",
    },
    year: "2026",
    role: { en: "Concept, interaction design, code", de: "Konzept, Interaction Design, Code" },
    status: "wip",
    tags: ["React", "TypeScript", "PWA", "MapLibre", { en: "Maps", de: "Karten" }, { en: "Open data", de: "Offene Daten" }],
    // thumbnail: { src: "/work/mapvent/thumb.webp", alt: { en: "...", de: "..." }, width: 1200, height: 900 },
    links: [
        { label: { en: "Open the app", de: "App öffnen" }, url: "https://insightfulguy.github.io/mapvent/" },
        { label: "GitHub", url: "https://github.com/InsightfulGuy/mapvent" },
    ],

    idea: {
        text: [
            {
                en: "Mapvent is a small Google Maps replacement for Zürich: a map with public transport directions, my own calendar events, and Zürich's events on the side. This Google Maps replacement removes also a lot of bloat that is usually on there, which usually annoys me a bit.",
                de: "Mapvent ist ein kleiner Google-Maps-Ersatz für Zürich: eine Karte mit ÖV-Verbindungen, meinen eigenen Kalender-Terminen und Events in Zürich nebenbei.",
            },
            {
                en: "The main path is short: tap a pin, tap “How to get there”, and you see the connections. Two taps.",
                de: "Der wichtigste Weg ist kurz: Pin antippen, «Wie komme ich hin?» antippen, und man sieht die Verbindungen. Zwei Taps.",
            },
        ],
    },

    process: {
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
                en: "“How to get there” used to open Google Maps, which threw people out of the app. Now the connections come from open Swiss timetable data, right inside the app. Nothing is sent before you tap, and your position is rounded to about 100 m.",
                de: "«Wie komme ich hin?» hat früher Google Maps geöffnet und die Leute damit aus der App geworfen. Jetzt kommen die Verbindungen aus offenen Schweizer Fahrplandaten, direkt in der App. Vor dem Tippen wird nichts gesendet, und dein Standort wird auf etwa 100 m gerundet.",
            },
            {
                en: "A web app can't read the phone's calendar, and Google Calendar feeds can't be fetched from a browser. So instead of syncing, you share an event from your calendar app to Mapvent. No server needed.",
                de: "Eine Web-App kann den Kalender auf dem Handy nicht lesen, und Google-Kalender-Feeds lassen sich nicht aus dem Browser abrufen. Darum synchronisiert Mapvent nichts: Man teilt einen Termin aus der Kalender-App an Mapvent. Dafür braucht es keinen Server.",
            },
            {
                en: "Finding places had its own bugs: “Seestrasse 395” first matched a petrol station called “Seestrasse”, 1.7 km away. Now text with a number in it is looked up as an address first.",
                de: "Auch das Finden von Orten hatte seine Fehler: «Seestrasse 395» hat zuerst eine Tankstelle namens «Seestrasse» gefunden, 1,7 km entfernt. Jetzt wird Text mit einer Zahl darin zuerst als Adresse gesucht.",
            },
            {
                en: "The map is MapLibre GL (it replaced Leaflet), with tiles from OpenFreeMap: OpenStreetMap data, no API key. Timetables come from transport.opendata.ch.",
                de: "Die Karte ist MapLibre GL (statt Leaflet), mit Kacheln von OpenFreeMap: OpenStreetMap-Daten, ohne API-Key. Die Fahrpläne kommen von transport.opendata.ch.",
            },
            {
                en: "It became more of a map app than an events list, so I renamed it from Zuri Tonight to Mapvent.",
                de: "Es wurde mehr eine Karten-App als eine Event-Liste, darum habe ich es von Zuri Tonight in Mapvent umbenannt.",
            },
            {
                en: "Earlier test fixes still hold: the sport icon looked like a “no entry” sign on the map (now it's a dumbbell), the fourth filter didn't fit on small phones, and keyboard users lost their place after closing a detail view.",
                de: "Frühere Fixes aus Tests gelten weiterhin: Das Sport-Icon sah auf der Karte wie ein Fahrverbot aus (jetzt ist es eine Hantel), der vierte Filter passte nicht auf kleine Handys, und mit der Tastatur verlor man nach dem Schliessen einer Detailansicht seine Position.",
            },
        ],
    },

    outcome: {
        text: [
            {
                en: "A map with tilt and 3D buildings, where pins fly into view. A list view shows the same events with the same filters. A time switch (now, tonight, this weekend, a date) and four filters, like before.",
                de: "Eine Karte mit Neigung und 3D-Gebäuden, in der die Pins ins Bild fliegen. Eine Listenansicht zeigt dieselben Events mit denselben Filtern. Ein Zeitschalter (jetzt, heute Abend, dieses Wochenende, ein Datum) und vier Filter, wie bisher.",
            },
            {
                en: "Public transport directions inside the app: three connections with times, changes, lines (S2, Tram 4…), walking time, platform and delays, plus earlier and later ones. Arrive on time or 5, 10 or 15 minutes early. Start from your location, the “Near me” area, or a stop you search for. No Google, no account.",
                de: "ÖV-Verbindungen direkt in der App: drei Verbindungen mit Zeiten, Umstiegen, Linien (S2, Tram 4 …), Fussweg, Gleis und Verspätungen, dazu frühere und spätere. Pünktlich ankommen oder 5, 10 oder 15 Minuten früher. Start ist dein Standort, das Gebiet bei «In der Nähe» oder eine Haltestelle, die du suchst. Ohne Google, ohne Konto.",
            },
            {
                en: "“My evening” shows the route between your planned events on the map and can fly through it.",
                de: "«Mein Abend» zeigt die Route zwischen deinen geplanten Events auf der Karte und kann sie abfliegen.",
            },
            {
                en: "Your own calendar events: share one from your calendar app (Android, installed app) or import an .ics file. It becomes its own pin with directions. Only the location text is looked up online, everything else stays on your device.",
                de: "Deine eigenen Kalender-Termine: Teil einen aus deiner Kalender-App (Android, installierte App) oder importier eine .ics-Datei. Er wird zu einem eigenen Pin mit Verbindungen. Nur der Ortstext wird online gesucht, alles andere bleibt auf deinem Gerät.",
            },
            {
                en: "It can be installed, the list works offline, and it has light and dark mode. It works with keyboard and screen reader and respects reduced motion.",
                de: "Man kann sie installieren, die Liste funktioniert offline, und es gibt einen hellen und einen dunklen Modus. Sie funktioniert mit Tastatur und Screenreader und respektiert «Bewegung reduzieren».",
            },
            {
                en: "All Zürich events are invented demo data, and the app says so with a “Demo data” label. The demo week moves along with the current week, so there's always something on tonight.",
                de: "Alle Events in Zürich sind erfundene Demo-Daten, und die App zeigt das mit einem «Demo-Daten»-Label. Die Demo-Woche wandert mit der aktuellen Woche mit, darum ist heute Abend immer etwas los.",
            },
        ],
        media: [
            {
                type: "embed",
                src: "https://insightfulguy.github.io/mapvent/",
                title: { en: "Mapvent, live demo", de: "Mapvent, Live-Demo" },
                aspectRatio: "4 / 3",
            },
        ],
    },

    people: {
        text: [],
    },

    reflection: {
        text: [],
    },
}

export default mapvent
