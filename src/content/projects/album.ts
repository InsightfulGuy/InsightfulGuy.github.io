import type { Project } from "../types"

// Album and cover in one project. Cover media is in public/work/album-artwork/, songs go in public/work/album/
// The old link #/work/album-artwork redirects here, see router.ts
const album: Project = {
    id: "album",
    title: { en: "Album + visual identity", de: "Album + visuelle Identität" },
    // was: { en: "Music · Visual identity", de: "Musik · Visuelle Identität" }, now starts with "Album" for the tag line
    type: { en: "Album · Visual identity", de: "Album · Visuelle Identität" },
    context: { en: "School (VA)", de: "Schule (VA)" },
    year: "2026",
    summary: {
        en: "A rock album about the struggles and worries of Gen Z, with its own cover, booklet and disc. It's my Vertiefungsarbeit, part of the final grade of my apprenticeship.",
        de: "Ein Rockalbum über die Sorgen und Kämpfe der Gen Z, mit eigenem Cover, Booklet und eigener Disc. Es entsteht als meine Vertiefungsarbeit, die Teil meines Lehrabschlusses ist.",
    },
    question: {
        en: "What worries people my age, and what makes someone really listen?",
        de: "Was beschäftigt Leute in meinem Alter, und was bringt jemanden dazu, wirklich zuzuhören?",
    },
    signals: ["people", "physical", "sound"],
    forWhom: "TODO: who should hear it?",
    testedWith: "TODO: who did you show the songs or the cover to?",
    // DRAFT – Tristan to confirm: the cover collage is made in Photopea
    tools: ["Photopea", "TODO: what do you record and mix with?"],
    timeSpan: "TODO: from when to when?",
    status: "wip",
    tags: [{ en: "Music production", de: "Musikproduktion" }, "Rock", "Collage", "Zine", "CD"],
    // was: the Press Play cover concept (press-play-cover.webp). Now the Generation Static booklet
    thumbnail: {
        src: "/work/album-artwork/gs-booklet-cover.webp",
        alt: {
            en: "Album cover Generation Static: a huge bloodshot eye in black and white, the title in torn letters above and below",
            de: "Albumcover Generation Static: ein riesiges, blutunterlaufenes Auge in Schwarz-Weiss, darüber und darunter der Titel in gerissenen Buchstaben",
        },
        width: 1200,
        height: 1200,
    },
    hero: {
        type: "image",
        src: "/work/album-artwork/gs-booklet-cover.webp",
        alt: {
            en: "Album cover Generation Static: a huge bloodshot eye in black and white, the title in torn letters above and below",
            de: "Albumcover Generation Static: ein riesiges, blutunterlaufenes Auge in Schwarz-Weiss, darüber und darunter der Titel in gerissenen Buchstaben",
        },
        width: 1200,
        height: 1200,
        // DRAFT – Tristan to confirm
        caption: { en: "The cover of Generation Static. The eye started as a pencil sketch.", de: "Das Cover von Generation Static. Das Auge war zuerst eine Bleistiftskizze." },
    },
    links: [],
    // DRAFT – Tristan to confirm
    thread: { en: "The cover should look the way the album sounds.", de: "Das Cover soll so aussehen, wie das Album klingt." },

    idea: {
        text: [
            {
                en: "An album about the worries and struggles of people my age, based on what they told me.",
                de: "Ein Album über die Sorgen und Probleme von Leuten in meinem Alter, basierend auf dem, was sie mir erzählt haben.",
            },
            {
                en: "Streaming makes music weightless. It is everywhere, instantly, and it asks nothing of you: one tap, one skip, the next song. When a song costs nothing to start and nothing to leave, it easily becomes background.",
                de: "Streaming macht Musik schwerelos. Sie ist überall, sofort, und verlangt nichts von dir: einmal tippen, einmal skippen, nächster Song. Wenn es nichts kostet, einen Song zu starten oder abzubrechen, wird er schnell zur Hintergrundmusik.",
            },
            {
                en: "The whole industry is built around that next tap. The playlist decides the order, and the cover shrinks to a thumbnail. A CD works the other way round: it has a beginning and an end. You choose it, take it out of its case, put it in and press play. ==That small effort turns listening into something you do.==",
                de: "Die ganze Industrie ist auf diesen nächsten Tipp ausgerichtet. Die Playlist bestimmt die Reihenfolge, und das Cover schrumpft zum Vorschaubild. Eine CD funktioniert umgekehrt: Sie hat einen Anfang und ein Ende. Du wählst sie aus, nimmst sie aus der Hülle, legst sie ein und drückst auf Play. ==Dieser kleine Aufwand macht Zuhören zu etwas, das du selbst tust.==",
            },
        ],
        quote: {
            kicker: { en: "Why a CD", de: "Warum eine CD" },
            text: {
                en: "A CD is music you have to choose, hold and open. The cover and booklet turn a quick tap into a moment of attention that a stream can't give you.",
                de: "Eine CD ist Musik, die du auswählen, halten und öffnen musst. Cover und Booklet machen aus einem schnellen Tippen einen Moment der Aufmerksamkeit, den dir ein Stream nicht geben kann.",
            },
        },
        points: {
            title: { en: "Why a CD feels magic", de: "Was eine CD magisch macht" },
            items: [
                {
                    title: { en: "It slows you down", de: "Sie bremst dich" },
                    text: {
                        en: "Putting a disc in a player is a tiny ritual. You decided to listen, so you listen.",
                        de: "Eine Disc einzulegen ist ein kleines Ritual. Du hast dich fürs Zuhören entschieden, also hörst du zu.",
                    },
                },
                {
                    title: { en: "It has an order", de: "Sie hat eine Reihenfolge" },
                    text: {
                        en: "First track to last. The artist decides the journey, not an algorithm.",
                        de: "Vom ersten bis zum letzten Track. Die Reise bestimmt der Künstler, nicht ein Algorithmus.",
                    },
                },
                {
                    title: { en: "You can give it away", de: "Man kann sie verschenken" },
                    text: {
                        en: "Put it on a shelf, lend it to a friend. A musician I interviewed said that years later you look back at it and think “that's cool”. A lost file never gives you that.",
                        de: "Ins Regal stellen, jemandem ausleihen. Ein Musiker aus meinem Interview meinte, Jahre später schaue man sie an und denke: «Das ist cool.» Eine verlorene Datei gibt dir das nie.",
                    },
                },
                {
                    title: { en: "It lasts", de: "Sie bleibt" },
                    text: {
                        en: "It doesn't disappear when a subscription ends, and nobody can change it afterwards.",
                        de: "Sie verschwindet nicht, wenn ein Abo endet, und niemand kann sie nachträglich ändern.",
                    },
                },
                {
                    title: { en: "It shows the maker", de: "Sie zeigt, wer sie gemacht hat" },
                    text: {
                        en: "A disc someone burned and labelled themselves shows that a real person made it.",
                        de: "Eine selbst gebrannte und beschriftete Disc zeigt, dass ein echter Mensch dahintersteckt.",
                    },
                },
            ],
        },
    },

    research: {
        text: [
            {
                en: "The lyrics come from other people: I shared an anonymous Google Form in an online forum, where people could write about their worries and struggles. I'm using their answers as the guideline for the songs.",
                de: "Die Songtexte kommen von anderen Menschen: Ich habe ein anonymes Google-Formular in einem Online-Forum geteilt, in dem die Leute über ihre Sorgen und Probleme schreiben konnten. Ihre Antworten dienen mir als Grundlage für die Songs.",
            },
            "TODO: how many answers did you get, and which worries came up most? One or two anonymous quotes.",
            "TODO: the interview with the musician: what else did they tell you?",
        ],
        media: [{ type: "slot", label: "The research overview, anonymised (no names, no usernames)" }],
    },

    process: {
        text: [
            "TODO: process moment: a caption here about the anonymous survey.",
            "TODO: the songs: how an answer becomes lyrics, then a recording. Add a demo as audio if you can.",
            {
                en: "==The cover is the front door of the music.== Before a single note plays, it tells you who this is and what it feels like. It should have the same mood as the songs: raw, direct and honest, in the spirit of the 2000s. Recognisable at a glance, but still worth a closer look.",
                de: "==Das Cover ist die Eingangstür zur Musik.== Noch vor dem ersten Ton sagt es dir, wer das ist und wie es sich anfühlt. Es soll dieselbe Stimmung haben wie die Songs: roh, direkt und ehrlich, im Geist der 2000er. Auf den ersten Blick erkennbar, aber auch einen zweiten wert.",
            },
            {
                en: "These are pencil sketches from my sketchbook for a cover called “Maske” (mask): faces split down the middle, street lamps and roads, and lettering that runs through the rings of a disc.",
                de: "Das sind Bleistiftskizzen aus meinem Skizzenbuch für ein Cover namens «Maske»: in der Mitte geteilte Gesichter, Strassenlampen und Strassen, und ein Schriftzug, der durch die Ringe einer Disc läuft.",
            },
            "TODO: music video, the plan: which song, what it should feel like, storyboard, shot list, locations.",
            "TODO: music video, the making: who was involved, shooting days, camera and light, what went wrong, editing to the music.",
        ],
        // was: the "Maske" sketches (sketch-faces/street/portrait/rings) and the zine spread, kept in the comment at the end of this file
        media: [
            {
                type: "image",
                src: "/work/album-artwork/gs-sketchbook.webp",
                alt: {
                    en: "Eight pages from my sketchbook in pencil: characters with hair over their eyes, heart shirts, big eyes, skeletons and stars",
                    de: "Acht Seiten aus meinem Skizzenbuch in Bleistift: Figuren mit Haaren über den Augen, Herz-Shirts, grosse Augen, Skelette und Sterne",
                },
                width: 1536,
                height: 1024,
                // DRAFT – Tristan to confirm
                caption: { en: "Everything starts in my sketchbook, in pencil.", de: "Alles fängt in meinem Skizzenbuch an, mit Bleistift." },
            },
            {
                type: "compare",
                before: {
                    src: "/work/album-artwork/gs-sketch-eye.webp",
                    alt: {
                        en: "Pencil sketch of a big eye with cracks in the white",
                        de: "Bleistiftskizze eines grossen Auges mit Rissen im Weissen",
                    },
                    width: 358,
                    height: 220,
                },
                after: {
                    src: "/work/album-artwork/gs-final-eye.webp",
                    alt: {
                        en: "The same eye on the cover, in black and white with red veins",
                        de: "Dasselbe Auge auf dem Cover, in Schwarz-Weiss mit roten Adern",
                    },
                    width: 1200,
                    height: 677,
                },
                beforeLabel: { en: "Sketch", de: "Skizze" },
                afterLabel: { en: "Cover", de: "Cover" },
                // DRAFT – Tristan to confirm
                caption: { en: "The eye from my sketchbook became the cover.", de: "Das Auge aus meinem Skizzenbuch wurde zum Cover." },
            },
            {
                type: "compare",
                before: {
                    src: "/work/album-artwork/gs-sketch-skeleton.webp",
                    alt: {
                        en: "Pencil sketch of a skeleton from the front",
                        de: "Bleistiftskizze eines Skeletts von vorne",
                    },
                    width: 180,
                    height: 296,
                },
                after: {
                    src: "/work/album-artwork/gs-final-skeleton.webp",
                    alt: {
                        en: "The skeleton on the booklet page for No Idea, Nothing, light on black with a white outline",
                        de: "Das Skelett auf der Booklet-Seite zu No Idea, Nothing, hell auf Schwarz mit weissem Rand",
                    },
                    width: 570,
                    height: 840,
                },
                beforeLabel: { en: "Sketch", de: "Skizze" },
                afterLabel: { en: "Booklet", de: "Booklet" },
                // DRAFT – Tristan to confirm
                caption: { en: "The skeleton for song 1, No Idea, Nothing.", de: "Das Skelett für Song 1, No Idea, Nothing." },
            },
            {
                type: "compare",
                before: {
                    src: "/work/album-artwork/gs-sketch-be-like-them.webp",
                    alt: {
                        en: "Pencil sketch of a girl sitting, with a star top and striped arm warmers",
                        de: "Bleistiftskizze eines sitzenden Mädchens mit Stern-Top und gestreiften Armstulpen",
                    },
                    width: 238,
                    height: 496,
                },
                after: {
                    src: "/work/album-artwork/gs-final-be-like-them.webp",
                    alt: {
                        en: "The same girl on the booklet page for Be Like Them, black and white on a torn red shape",
                        de: "Dasselbe Mädchen auf der Booklet-Seite zu Be Like Them, schwarz-weiss auf einer gerissenen roten Form",
                    },
                    width: 510,
                    height: 900,
                },
                beforeLabel: { en: "Sketch", de: "Skizze" },
                afterLabel: { en: "Booklet", de: "Booklet" },
                // DRAFT – Tristan to confirm
                caption: { en: "The girl for song 2, Be Like Them.", de: "Das Mädchen für Song 2, Be Like Them." },
            },
            {
                type: "compare",
                before: {
                    src: "/work/album-artwork/gs-sketch-hair.webp",
                    alt: {
                        en: "Pencil sketch of a face with hair over the eyes and a heart on the shirt",
                        de: "Bleistiftskizze eines Gesichts mit Haaren über den Augen und einem Herz auf dem Shirt",
                    },
                    width: 184,
                    height: 258,
                },
                after: {
                    src: "/work/album-artwork/gs-final-hair.webp",
                    alt: {
                        en: "The face on the last booklet page, long black hair over the eyes and a broken red heart on the shirt",
                        de: "Das Gesicht auf der letzten Booklet-Seite, lange schwarze Haare über den Augen und ein gebrochenes rotes Herz auf dem Shirt",
                    },
                    width: 720,
                    height: 1080,
                },
                beforeLabel: { en: "Sketch", de: "Skizze" },
                afterLabel: { en: "Booklet", de: "Booklet" },
                // DRAFT – Tristan to confirm
                caption: { en: "The face for my thank-you page at the end.", de: "Das Gesicht für meine Danke-Seite am Schluss." },
            },
            {
                type: "compare",
                before: {
                    src: "/work/album-artwork/gs-scan-raw.webp",
                    alt: {
                        en: "A scanned pencil page on grey paper: faces, an eye, a skeleton and a girl with a star top",
                        de: "Eine gescannte Bleistiftseite auf grauem Papier: Gesichter, ein Auge, ein Skelett und ein Mädchen mit Stern-Top",
                    },
                    width: 768,
                    height: 1024,
                },
                after: {
                    src: "/work/album-artwork/gs-scan-clean.webp",
                    alt: {
                        en: "The same page cleaned up: white background, clear grey lines",
                        de: "Dieselbe Seite bereinigt: weisser Hintergrund, klare graue Linien",
                    },
                    width: 768,
                    height: 1024,
                },
                beforeLabel: { en: "Scan", de: "Scan" },
                afterLabel: { en: "Cleaned up", de: "Bereinigt" },
                // DRAFT – Tristan to confirm
                caption: { en: "Left the scan, right the cleaned-up lines I kept working with.", de: "Links der Scan, rechts die bereinigten Linien, mit denen ich weitergearbeitet habe." },
            },
        ],
    },

    outcome: {
        text: [
            {
                en: "The current concept is called “Press Play”: a collage of real worries, turned into a cover. Black, grey, paper and one loud pink. The disc is a simpler version of the same collage.",
                de: "Das aktuelle Konzept heisst «Press Play»: eine Collage aus echten Sorgen, die zum Cover wird. Schwarz, Grau, Papier und ein lautes Pink. Die Disc ist eine einfachere Version derselben Collage.",
            },
            {
                en: "==The booklet is the part you only find if you hold the CD in your hands.== The plan is one page per song, with fragments of the worries behind it, so you can read along while the music plays. One of the songs is about getting lost in endless scrolling. Turning pages is the opposite of that.",
                de: "==Das Booklet entdeckst du nur, wenn du die CD in den Händen hältst.== Geplant ist eine Seite pro Song, mit Fragmenten der Sorgen dahinter, damit man beim Hören mitlesen kann. Einer der Songs handelt davon, sich im endlosen Scrollen zu verlieren. Seiten umzublättern ist das Gegenteil davon.",
            },
            "TODO: the interactive album page: add it here as an embed when it exists.",
            "TODO: final cover, booklet page count and fonts, plus a photo of the printed CD.",
            "TODO: the finished music video. What are you happy with?",
        ],
        media: [
            { type: "slot", kind: "audio", label: "One song, my own recording (use type: \"audio\")" },
            { type: "slot", label: "Photo of the printed CD and booklet" },
            // Music video: upload it to YouTube as "unlisted", put its ID here and remove the comment markers.
            // The ID is the part after "watch?v=" in the link.
            // {
            //     type: "youtube",
            //     id: "VIDEO_ID",
            //     title: { en: "Music video", de: "Musikvideo" },
            //     caption: { en: "TODO: which song", de: "TODO: welcher Song" },
            // },
            // was: the Press Play cover/disc compare and booklet concept, kept in the comment at the end of this file
            {
                type: "image",
                src: "/work/album-artwork/gs-booklet-all.webp",
                alt: {
                    en: "All eight booklet pages of Generation Static: the cover, an about page, one page per song, a thank-you page and the last page saying Still figuring it out",
                    de: "Alle acht Booklet-Seiten von Generation Static: Cover, eine Seite über das Album, eine Seite pro Song, eine Danke-Seite und die letzte Seite mit Still figuring it out",
                },
                width: 2400,
                height: 1200,
                // DRAFT – Tristan to confirm
                caption: { en: "The whole booklet: one page per song.", de: "Das ganze Booklet: eine Seite pro Song." },
            },
            {
                type: "image",
                src: "/work/album-artwork/gs-booklet-song-1.webp",
                alt: {
                    en: "Booklet page 1, No Idea, Nothing: the title in big letters and the text about the song, with a skeleton",
                    de: "Booklet-Seite 1, No Idea, Nothing: der Titel in grossen Buchstaben und der Text zum Song, mit einem Skelett",
                },
                width: 1200,
                height: 1200,
                // DRAFT – Tristan to confirm
                caption: { en: "Song 1: No Idea, Nothing.", de: "Song 1: No Idea, Nothing." },
            },
            {
                type: "image",
                src: "/work/album-artwork/gs-booklet-song-2.webp",
                alt: {
                    en: "Booklet page 2, Be Like Them: the title in big letters and the text about the song, with a girl on a torn red shape",
                    de: "Booklet-Seite 2, Be Like Them: der Titel in grossen Buchstaben und der Text zum Song, mit einem Mädchen auf einer gerissenen roten Form",
                },
                width: 1200,
                height: 1200,
                // DRAFT – Tristan to confirm
                caption: { en: "Song 2: Be Like Them.", de: "Song 2: Be Like Them." },
            },
            {
                type: "image",
                src: "/work/album-artwork/gs-booklet-song-3.webp",
                alt: {
                    en: "Booklet page 3, Where Is This Going: the title in big letters and the text about the song, with a photo of a train station and a red burst with a question mark",
                    de: "Booklet-Seite 3, Where Is This Going: der Titel in grossen Buchstaben und der Text zum Song, mit einem Foto von einem Bahnhof und einer roten Zacke mit Fragezeichen",
                },
                width: 1200,
                height: 1200,
                // DRAFT – Tristan to confirm
                caption: { en: "Song 3: Where Is This Going.", de: "Song 3: Where Is This Going." },
            },
            {
                type: "image",
                src: "/work/album-artwork/gs-booklet-song-4.webp",
                alt: {
                    en: "Booklet page 4, Room for Everyone: the title in big letters and the text about the song, with a girl seen from behind on a torn red shape",
                    de: "Booklet-Seite 4, Room for Everyone: der Titel in grossen Buchstaben und der Text zum Song, mit einem Mädchen von hinten auf einer gerissenen roten Form",
                },
                width: 1200,
                height: 1200,
                // DRAFT – Tristan to confirm
                caption: { en: "Song 4: Room for Everyone.", de: "Song 4: Room for Everyone." },
            },
        ],
        quote: {
            kicker: { en: "One system", de: "Ein System" },
            text: {
                en: "The cover makes you curious, the booklet rewards attention, the disc asks for a decision, and the songs deliver the message.",
                de: "Das Cover macht neugierig, das Booklet belohnt Aufmerksamkeit, die Disc verlangt eine Entscheidung, und die Songs bringen die Botschaft.",
            },
            note: {
                en: "The songs ask how we get back to real, present, human experiences. A handmade object is one small, concrete answer.",
                de: "Die Songs fragen, wie wir zu echten, menschlichen Erlebnissen im Hier und Jetzt zurückfinden. Ein handgemachtes Objekt ist eine kleine, konkrete Antwort.",
            },
        },
    },

    testing: {
        text: ["TODO: who listened to a song or held the booklet, what they did, what surprised you, what you changed."],
    },

    reflection: {
        text: ["TODO: what worked, what didn't, what would you do differently?"],
    },
}

export default album

// Old images (Press Play and Maske concepts), replaced by the Generation Static booklet in Dec 2026:
/*
    thumbnail: {
        src: "/work/album-artwork/press-play-cover.webp",
        alt: {
            en: "Press Play cover concept: torn black-and-white paper, brush lettering and pink scribbles",
            de: "Cover-Konzept Press Play: gerissenes schwarz-weisses Papier, Pinselschrift und pinke Kritzeleien",
        },
        media: [
            {
                type: "compare",
                before: {
                    src: "/work/album-artwork/sketch-faces.webp",
                    alt: {
                        en: "Pencil sketch: two faces in profile look at each other in front of grid walls, with the word Maske above them",
                        de: "Bleistiftskizze: zwei Gesichter im Profil schauen sich vor Gitterwänden an, darüber das Wort Maske",
                    },
                    width: 967,
                    height: 854,
                },
                after: {
                    src: "/work/album-artwork/sketch-street.webp",
                    alt: {
                        en: "Pencil sketch: a road with street lamps, two masked faces in profile and the word Maske in the middle",
                        de: "Bleistiftskizze: eine Strasse mit Lampen, zwei maskierte Gesichter im Profil und in der Mitte das Wort Maske",
                    },
                    width: 774,
                    height: 756,
                },
                beforeLabel: { en: "Face to face", de: "Gegenüber" },
                afterLabel: { en: "Street", de: "Strasse" },
                caption: { en: "Two directions for the cover: people facing each other, or the street.", de: "Zwei Richtungen für das Cover: Menschen, die sich gegenüberstehen, oder die Strasse." },
            },
            {
                type: "compare",
                before: {
                    src: "/work/album-artwork/sketch-portrait.webp",
                    alt: {
                        en: "Pencil sketch: a face seen from the front, split by a vertical line, inside two circles",
                        de: "Bleistiftskizze: ein Gesicht von vorne, durch eine senkrechte Linie geteilt, in zwei Kreisen",
                    },
                    width: 910,
                    height: 808,
                },
                after: {
                    src: "/work/album-artwork/sketch-rings.webp",
                    alt: {
                        en: "Pencil sketch: rings like on a disc, with the letters of Maske running from top to bottom",
                        de: "Bleistiftskizze: Ringe wie auf einer Disc, die Buchstaben von Maske laufen von oben nach unten",
                    },
                    width: 728,
                    height: 723,
                },
                beforeLabel: { en: "Split face", de: "Geteiltes Gesicht" },
                afterLabel: { en: "Rings", de: "Ringe" },
                caption: { en: "The split face, and the lettering following the rings of a disc.", de: "Das geteilte Gesicht, und der Schriftzug, der den Ringen einer Disc folgt." },
            },
            {
                type: "image",
                src: "/work/album-artwork/zine-spread.webp",
                alt: {
                    en: "Black-and-white zine spread with torn typewriter text, handwritten lyrics, film strips, crowd photos and strips of blue tape over the eyes",
                    de: "Schwarz-weisse Zine-Doppelseite mit gerissenem Schreibmaschinentext, handgeschriebenen Songzeilen, Filmstreifen, Konzertfotos und blauem Klebeband über den Augen",
                },
                width: 1812,
                height: 1290,
                caption: {
                    en: "Zine spread with the lyrics of “Pressure” by Negative Approach and “Suburban Home” by Descendents. Torn paper, type and handwriting on one page: the direction for the booklet.",
                    de: "Zine-Doppelseite mit den Songtexten von «Pressure» von Negative Approach und «Suburban Home» von Descendents. Gerissenes Papier, Druckschrift und Handschrift auf einer Seite: die Richtung für das Booklet.",
                },
            },
            {
                type: "compare",
                before: {
                    src: "/work/album-artwork/press-play-cover.webp",
                    // TODO: a short part of MY OWN track (10–20 s, mp3), then uncomment. Adds a play button on the cover.
                    // snippet: "/work/album/snippet.mp3",
                    alt: {
                        en: "Cover concept: Press Play in brush letters on torn paper, with notes saying too much info and no future, and a play button circled in pink",
                        de: "Cover-Konzept: Press Play in Pinselschrift auf gerissenem Papier, dazu die Zettel «too much info» und «no future?» und ein pink eingekreistes Play-Zeichen",
                    },
                    width: 1000,
                    height: 1000,
                },
                after: {
                    src: "/work/album-artwork/press-play-disc.webp",
                    alt: {
                        en: "Disc concept with the same collage, lettering and pink play button",
                        de: "Disc-Konzept mit derselben Collage, Schrift und pinkem Play-Zeichen",
                    },
                    width: 960,
                    height: 948,
                },
                beforeLabel: "Cover",
                afterLabel: "Disc",
                caption: { en: "Press Play: the cover, and the simpler version on the disc.", de: "Press Play: das Cover und die einfachere Version auf der Disc." },
            },
            {
                type: "image",
                src: "/work/album-artwork/press-play-booklet.webp",
                alt: {
                    en: "Booklet concept: a track list on the left (Second Look, Get Up, Look Up, Press Play), headphones and a note saying just breathe on the right",
                    de: "Booklet-Konzept: links die Trackliste (Second Look, Get Up, Look Up, Press Play), rechts Kopfhörer und ein Zettel mit «just breathe»",
                },
                width: 1500,
                height: 610,
                caption: { en: "Booklet concept with the track list.", de: "Booklet-Konzept mit der Trackliste." },
            },
*/
