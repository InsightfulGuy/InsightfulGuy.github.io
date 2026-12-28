import type { Project } from "../types"

// Media for this project goes in public/work/different-minds/
// People are only P1, P2 and P3 here. No names, and nothing about a diagnosis.
const differentMinds: Project = {
    id: "different-minds",
    // TODO: I may rename it. Idea, so it's about the principles and not only this site: "Designing for different minds" / "Gestalten für verschiedene Köpfe"
    title: { en: "Designing my portfolio for different minds", de: "Mein Portfolio für verschiedene Köpfe gestalten" },
    type: { en: "Web · Inclusive design", de: "Web · Inklusives Design" },
    context: "TODO: context: free time, school or apprenticeship?",
    summary: {
        en: "This website, with a calm mode you can switch on at the top of every page.",
        de: "Diese Website, mit einem ruhigen Modus, den man oben auf jeder Seite einschalten kann.",
    },
    status: "wip",
    // DRAFT – Tristan to confirm
    // was: en "How can my portfolio keep its personality and still be calm and readable for neurodivergent readers?"
    //      de "Wie behält mein Portfolio seinen Charakter und bleibt trotzdem ruhig und lesbar für neurodivergente Menschen?"
    question: {
        en: "How can something I make keep its personality and still be clear for people who read and focus differently?",
        de: "Wie kann etwas, das ich mache, seinen Charakter behalten und trotzdem klar sein für Menschen, die anders lesen und sich anders konzentrieren?",
    },
    signals: ["people", "screen"],
    thumbnail: {
        src: "/work/different-minds/cover.webp",
        alt: {
            en: "The homepage of this site twice: on the left the normal version, on the right calm mode",
            de: "Die Startseite dieser Website zweimal: links die normale Version, rechts der ruhige Modus",
        },
        width: 1600,
        height: 900,
    },
    bannerPosition: "50% 20%",
    hero: {
        type: "image",
        src: "/work/different-minds/cover.webp",
        alt: {
            en: "The homepage of this site twice: on the left the normal version, on the right calm mode",
            de: "Die Startseite dieser Website zweimal: links die normale Version, rechts der ruhige Modus",
        },
        width: 1600,
        height: 900,
        caption: {
            en: "Normal on the left, calm mode on the right, in the earlier dark version of this site.",
            de: "Links normal, rechts der ruhige Modus, in der früheren dunklen Version dieser Website.",
        },
    },
    role: { en: "Concept, interviews, design", de: "Konzept, Interviews, Design" },
    // DRAFT – Tristan to confirm
    // was: en "Neurodivergent readers, and anyone who wants a calmer page" / de "Neurodivergente Menschen und alle, die eine ruhigere Seite möchten"
    forWhom: {
        en: "Everyone who uses what I make, including people who read and focus differently",
        de: "Alle, die meine Sachen benutzen, auch Menschen, die anders lesen und sich anders konzentrieren",
    },
    testedWith: "TODO: after the tests, e.g. three friends (P1 to P3).",
    tools: ["React", "TypeScript", "CSS"],
    timeSpan: { en: "Since December 2026", de: "Seit Dezember 2026" },

    idea: {
        text: [
            // was: en "While building this portfolio, I researched how neurodivergent people read websites and interviewed two people. Since then, I check my work for it."
            //      de "Während ich dieses Portfolio gebaut habe, habe ich recherchiert, wie neurodivergente Menschen Websites lesen, und zwei Personen interviewt. Seither prüfe ich meine Arbeiten darauf."
            // DRAFT – Tristan to confirm
            {
                en: "Not everyone reads a screen the same way. Some people, for example with ADHD, autism or dyslexia, get lost in long text, busy layouts or things that move by surprise.",
                de: "Nicht alle lesen einen Bildschirm gleich. Manche, zum Beispiel mit ADHS, Autismus oder Legasthenie, verlieren sich in langen Texten, vollen Layouts oder Dingen, die sich überraschend bewegen.",
            },
            // DRAFT – Tristan to confirm
            {
                en: "While building this portfolio, I read two guides and interviewed two people about it. Out of that came a few principles that I now use in my apps and websites. They don't take anything away, they make things clearer for everyone.",
                de: "Während ich dieses Portfolio gebaut habe, habe ich zwei Leitfäden gelesen und zwei Personen dazu interviewt. Daraus sind ein paar Prinzipien entstanden, die ich jetzt in meinen Apps und Websites benutze. Sie nehmen nichts weg, sie machen die Dinge für alle klarer.",
            },
        ],
        // DRAFT – Tristan to confirm
        points: {
            title: { en: "The principles I use in my apps", de: "Die Prinzipien in meinen Apps" },
            items: [
                {
                    title: { en: "Short, plain text", de: "Kurzer, einfacher Text" },
                    text: {
                        en: "One topic per paragraph and short sentences. Here: every project starts with one question and a fact box.",
                        de: "Ein Thema pro Absatz und kurze Sätze. Hier: Jedes Projekt beginnt mit einer Frage und einer Faktenbox.",
                    },
                },
                {
                    title: { en: "The same place every time", de: "Immer am gleichen Ort" },
                    text: {
                        en: "A calm background and the same layout on every page, so you know where to look.",
                        de: "Ein ruhiger Hintergrund und auf jeder Seite das gleiche Layout, damit man weiss, wo man hinschauen muss.",
                    },
                },
                {
                    title: { en: "No surprises", de: "Keine Überraschungen" },
                    text: {
                        en: "Nothing moves or pops up without a reason. In Mapvent, a short screen explains why before the phone asks for notifications.",
                        de: "Nichts bewegt sich oder springt auf ohne Grund. In Mapvent erklärt ein kurzer Screen das Warum, bevor das Handy nach Mitteilungen fragt.",
                    },
                },
                {
                    title: { en: "Not only colour", de: "Nicht nur Farbe" },
                    text: {
                        en: "Meaning never depends on colour alone. Mapvent uses one pin colour and icons for the categories.",
                        de: "Bedeutung hängt nie nur an der Farbe. Mapvent nutzt eine Pin-Farbe und Icons für die Kategorien.",
                    },
                },
                {
                    title: { en: "People choose", de: "Die Leute entscheiden" },
                    text: {
                        en: "A simpler version is one click away, and the device setting for less motion is respected. Here: Calm mode.",
                        de: "Eine einfachere Version ist einen Klick entfernt, und die Geräte-Einstellung für weniger Bewegung wird beachtet. Hier: der ruhige Modus.",
                    },
                },
            ],
        },
    },
    research: {
        text: [
            {
                en: "I interviewed two people for this project. I call them P1 and P2 here, because who they are stays private. I wanted to hear from them directly, and not only read guidelines.",
                de: "Für dieses Projekt habe ich zwei Personen interviewt. Ich nenne sie hier P1 und P2, denn wer sie sind, bleibt privat. Ich wollte es direkt von ihnen hören und nicht nur Richtlinien lesen.",
            },
            {
                en: "TODO: P1 told me that ... On websites, ... is hard for them. What helps is ...",
                de: "TODO: P1 hat mir erzählt, dass ... Auf Websites ist ... schwierig. Was hilft, ist ...",
            },
            {
                en: "TODO: P2 told me that ... On websites, ... is hard for them. What helps is ...",
                de: "TODO: P2 hat mir erzählt, dass ... Auf Websites ist ... schwierig. Was hilft, ist ...",
            },
            {
                en: "TODO: Both said ... They disagreed about ... Because of that, I changed ...",
                de: "TODO: Beide sagten ... Nicht einig waren sie sich bei ... Deshalb habe ich ... geändert.",
            },
            {
                en: "I also used two published guides: “Making Content Usable” by the [W3C](https://www.w3.org/TR/coga-usable/) and the [accessibility posters](https://ukhomeoffice.github.io/accessibility-posters/) by the UK Home Office.",
                de: "Dazu habe ich zwei veröffentlichte Leitfäden benutzt: «Making Content Usable» vom [W3C](https://www.w3.org/TR/coga-usable/) und die [Accessibility-Poster](https://ukhomeoffice.github.io/accessibility-posters/) vom britischen Home Office.",
            },
        ],
        points: {
            title: { en: "What the guides say, in short", de: "Was die Leitfäden sagen, kurz" },
            items: [
                {
                    title: { en: "Keep text short and plain", de: "Text kurz und einfach halten" },
                    text: { en: "One topic per paragraph, short sentences, no wall of text.", de: "Ein Thema pro Absatz, kurze Sätze, keine Textwand." },
                },
                {
                    title: { en: "Keep the page calm", de: "Die Seite ruhig halten" },
                    text: { en: "Plain backgrounds behind text, simple colours, the same layout everywhere.", de: "Ruhige Hintergründe hinter Text, einfache Farben, überall das gleiche Layout." },
                },
                {
                    title: { en: "Let people decide", de: "Die Leute entscheiden lassen" },
                    text: { en: "Nothing moves by surprise, and there's a simpler version if you want it.", de: "Nichts bewegt sich überraschend, und wer will, bekommt eine einfachere Version." },
                },
            ],
        },
    },
    process: {
        text: [
            {
                en: "First I checked my own site against the guides. My zine style was part of the problem: a grain texture behind all the text, tilted photos, and a lot going on at the top.",
                de: "Zuerst habe ich meine eigene Seite mit den Leitfäden verglichen. Mein Zine-Stil war ein Teil des Problems: eine Körnung hinter dem ganzen Text, schräge Fotos und ganz oben sehr viel auf einmal.",
            },
            {
                en: "I didn't want to throw the style away. So there are two versions of the same page: the normal one, and ==a calm mode with the same content in the same order==.",
                de: "Den Stil wollte ich nicht wegwerfen. Darum gibt es zwei Versionen derselben Seite: die normale und ==einen ruhigen Modus mit dem gleichen Inhalt in der gleichen Reihenfolge==.",
            },
        ],
        points: {
            title: { en: "What calm mode changes", de: "Was der ruhige Modus ändert" },
            items: [
                {
                    title: { en: "Plain background", de: "Ruhiger Hintergrund" },
                    text: { en: "No texture, no tape, no torn paper.", de: "Keine Körnung, kein Klebeband, kein gerissenes Papier." },
                },
                {
                    title: { en: "Nothing moves", de: "Nichts bewegt sich" },
                    text: { en: "No animations, and nothing tilts.", de: "Keine Animationen, und nichts steht schräg." },
                },
                {
                    title: { en: "Easier to read", de: "Leichter zu lesen" },
                    text: { en: "Bigger text, more space, short lines, and plain type instead of handwriting.", de: "Grösserer Text, mehr Abstand, kurze Zeilen und normale Schrift statt Handschrift." },
                },
                {
                    title: { en: "It remembers you", de: "Er merkt sich deine Wahl" },
                    text: { en: "It's also on by itself if your device is set to reduce motion.", de: "Er ist auch von selbst an, wenn dein Gerät auf weniger Bewegung eingestellt ist." },
                },
            ],
        },
    },
    outcome: {
        text: [
            {
                en: "Try it yourself: switch on Calm mode at the top of the page.",
                de: "Probier es selbst aus: Schalte oben auf der Seite den ruhigen Modus ein.",
            },
        ],
        media: [
            {
                type: "compare",
                before: {
                    src: "/work/different-minds/home-normal.webp",
                    alt: { en: "Screenshot of the homepage, normal version with tape, texture and tilted photos", de: "Screenshot: die Startseite, normale Version mit Klebeband, Körnung und schrägen Fotos" },
                    width: 1440,
                    height: 1300,
                },
                after: {
                    src: "/work/different-minds/home-calm.webp",
                    alt: { en: "Screenshot of the homepage, calm mode with a plain background and straight pictures", de: "Screenshot: die Startseite, ruhiger Modus mit einfarbigem Hintergrund und geraden Bildern" },
                    width: 1440,
                    height: 1300,
                },
                beforeLabel: { en: "Normal", de: "Normal" },
                afterLabel: { en: "Calm mode", de: "Ruhiger Modus" },
                caption: { en: "The homepage: same content, same order.", de: "Die Startseite: gleicher Inhalt, gleiche Reihenfolge." },
            },
            {
                type: "compare",
                before: {
                    src: "/work/different-minds/project-normal.webp",
                    alt: { en: "Screenshot of a project page, normal version with a bright card and handwriting", de: "Screenshot: eine Projektseite, normale Version mit heller Karte und Handschrift" },
                    width: 1440,
                    height: 1300,
                },
                after: {
                    src: "/work/different-minds/project-calm.webp",
                    alt: { en: "Screenshot of a project page, calm mode with a dark box and plain type", de: "Screenshot: eine Projektseite, ruhiger Modus mit dunkler Box und normaler Schrift" },
                    width: 1440,
                    height: 1300,
                },
                beforeLabel: { en: "Normal", de: "Normal" },
                afterLabel: { en: "Calm mode", de: "Ruhiger Modus" },
                caption: { en: "A project page: the short version stays at the top.", de: "Eine Projektseite: Die Kurzversion bleibt oben." },
            },
        ],
    },
    testing: {
        text: [
            "TODO: process moment: testing with three friends → what happened in the calm view.",
            {
                en: "Still in the works. Next I'm testing this site with three friends, with calm mode off and on. I'll write down what they do, and change what doesn't work.",
                de: "Noch in Arbeit. Als Nächstes teste ich diese Seite mit drei Leuten aus meinem Freundeskreis, mit und ohne ruhigen Modus. Ich schreibe auf, was sie machen, und ändere, was nicht funktioniert.",
            },
            "TODO: what did they do, and what was different with calm mode on?",
        ],
        media: [{ type: "slot", label: "Photo of a test session (hands and screen, no faces)" }],
    },
    reflection: {
        text: [
            {
                en: "Not everything belongs in a special mode. Reading times, shorter lines and captions under the drawings are now in the normal version too, because they make the page easier to use for everyone.",
                de: "Nicht alles gehört in einen eigenen Modus. Lesezeiten, kürzere Zeilen und Bildlegenden unter den Zeichnungen gibt es jetzt auch in der normalen Version, weil die Seite damit für alle einfacher wird.",
            },
        ],
    },
}

export default differentMinds
