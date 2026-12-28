import type { Project } from "../types"

// New drawings go in public/work/drawings/, with one entry each in a `series`
const drawings: Project = {
    id: "drawings",
    title: { en: "Drawings & Collage", de: "Zeichnungen & Collagen" },
    type: { en: "Drawing · Collage", de: "Zeichnung · Collage" },
    context: "TODO: context: free time, school or apprenticeship?",
    // DRAFT – Tristan to confirm (opener; EN is your sentence, the summary below stays as it is)
    intro: {
        en: "I mostly work with collage and edits, starting from quick sketches.",
        de: "Ich arbeite meistens mit Collagen und Bearbeitungen, ausgehend von schnellen Skizzen.",
    },
    summary: {
        en: "Doodles, collages and zine pages: the things I make without a plan. This is where my visual style comes from.",
        de: "Doodles, Collagen und Zine-Seiten: die Dinge, die ich ohne Plan mache. Hier entsteht mein visueller Stil.",
    },
    question: {
        en: "What happens on paper before I know what I'm making?",
        de: "Was passiert auf dem Papier, bevor ich weiss, was ich mache?",
    },
    signals: ["physical"],
    // DRAFT – Tristan to confirm: all collages are made in Photopea (layered PSD files)
    tools: ["Photopea", "TODO: what do you draw with? pencil, fineliner, scanner?"],
    timeSpan: "TODO: from when are these?",
    thumbnail: {
        src: "/work/album-artwork/sketch-portrait.webp",
        alt: {
            en: "Pencil sketch: a face seen from the front, split by a vertical line, inside two circles",
            de: "Bleistiftskizze: ein Gesicht von vorne, durch eine senkrechte Linie geteilt, in zwei Kreisen",
        },
        width: 910,
        height: 808,
    },
    // DRAFT – Tristan to confirm
    thread: { en: "When I read comics, I hear music.", de: "Wenn ich Comics lese, höre ich Musik." },

    idea: {
        text: [
            {
                en: "Paper is my thinking tool. These pencil sketches started as faces, roads and rings, and became ideas for [my album cover](#/work/album). Mergers & Misfits also started as doodles in my notebook.",
                de: "Papier ist mein Denkwerkzeug. Diese Bleistiftskizzen fingen mit Gesichtern, Strassen und Ringen an und wurden zu Ideen für [mein Albumcover](#/work/album). Auch Mergers & Misfits hat mit Kritzeleien in meinem Notizbuch angefangen.",
            },
            "TODO: add more drawings that have nothing to do with the album, e.g. doodles and game characters.",
        ],
    },

    // Small series instead of one loose gallery. 8 to 10 pieces in total (dev warns under 6 or over 12).
    // Replace each { slot: ... } with a real piece: { src, alt, width, height, caption }.
    // The song or genre goes in soundsLike, as text only. Never official comic art, logos or audio.
    series: [
        {
            // DRAFT – Tristan to confirm
            title: { en: "What comics sound like", de: "Wie Comics klingen" },
            // DRAFT – Tristan to confirm (the first sentence moved into `thread` above)
            // was: "When I read comics, I hear music. Each piece is my own drawing or collage, with the song or genre I hear."
            intro: {
                en: "Each piece is my own drawing or collage. Point at it, or tap it once, to see the song or genre I hear when I read that comic.",
                de: "Jedes Stück ist meine eigene Zeichnung oder Collage. Zeig darauf oder tipp einmal darauf, dann siehst du den Song oder das Genre, das ich beim Lesen höre.",
            },
            // soundsLike: text only, e.g. "→ Starman". Shows on hover / first tap, always in Calm mode.
            pieces: [
                { slot: "My drawing or collage", caption: "Absolute Wonder Woman", soundsLike: { en: "→ metal", de: "→ Metal" } },
                { slot: "My drawing or collage", caption: "Superman", soundsLike: { en: "→ “Starman”", de: "→ «Starman»" } },
                { slot: "My drawing or collage", caption: "TODO: comic", soundsLike: "TODO: → song or genre" },
            ],
        },
        // Jugendstreik: new collages from my own photos (Dec 2026). Text: Tristan's own (EN), DE is a draft.
        // The old series (SRF photos, old collages) is kept in a comment at the end of this file.
        // TODO: the PNGs are 12–13 MB each. A WebP copy (about 2000 px high) would load much faster.
        {
            title: { en: "Reacting to the world", de: "Auf die Welt reagieren" },
            subtitle: { en: "Jugendstreik Zürich, 20.11.2026", de: "Jugendstreik Zürich, 20.11.2026" },
            intro: [
                {
                    en: "All photos were taken by me on 20 November 2026 during the Jugendstreik (youth strike) in Zürich. Young people across Switzerland went on strike that day against rising military spending and cuts to education, health and climate protection. The march in Zürich took place in the evening. I walked with it and photographed it with my phone.",
                    de: "Alle Fotos habe ich am 20. November 2026 am Jugendstreik in Zürich gemacht. Jugendliche in der ganzen Schweiz streikten an diesem Tag gegen steigende Militärausgaben und Kürzungen bei Bildung, Gesundheit und Klimaschutz. Der Umzug in Zürich fand am Abend statt. Ich bin mitgelaufen und habe ihn mit meinem Handy fotografiert.",
                },
                {
                    en: "The people in my photos didn't agree to be shown online, and taking part in a demonstration is personal information. In Switzerland, everyone has the right to decide whether pictures of them are published. My portfolio is a public website, so I made every recognizable face unrecognizable. In the source photos, faces are covered with a neutral mosaic. This shows the original scene as honestly as possible, with only the faces hidden.",
                    de: "Die Menschen auf meinen Fotos haben natürlich nicht zugestimmt, online gezeigt zu werden, und die Teilnahme an einer Demonstration ist eine persönliche Information. In der Schweiz darf jede Person selbst entscheiden, ob Bilder von ihr veröffentlicht werden. Mein Portfolio ist eine öffentliche Website, darum habe ich jedes erkennbare Gesicht unkenntlich gemacht. In den Ausgangsfotos sind die Gesichter mit einem neutralen Mosaik verdeckt. So zeige ich die Szene so ehrlich wie möglich, nur die Gesichter sind versteckt.",
                },
                {
                    en: "In the collages, faces are covered with paper faces: small torn paper cut-outs with drawn expressions. They protect people's identity but also give them a voice back. Instead of erasing them, I show what the evening felt like: determined, tired, loud, unsure, hopeful.",
                    de: "In den Collagen sind die Gesichter mit Papiergesichtern verdeckt: kleine gerissene Papierschnipsel mit gezeichneten Gesichtsausdrücken. Sie schützen die Identität der Menschen, geben ihnen aber auch eine Stimme zurück. Statt sie auszulöschen, zeige ich, wie sich der Abend angefühlt hat: entschlossen, müde, laut, unsicher, hoffnungsvoll.",
                },
            ],
            pieces: [
                {
                    src: "/collages/Jugendstreik_1_Bildung_statt_Bomben.png",
                    alt: {
                        en: "Collage on grid paper: BILDUNG in ransom-note letters, then “statt” and a school timetable with crossed-out subjects, every Friday marked STREIK and circled in red. Below, a photo of the evening march with the banner “Jugend gegen Krieg und Krise!”, paper faces over the people, “UNENTSCHULDIGT!” in red and a scrap with the pirate flag. At the bottom, BOMBEN crossed out in purple.",
                        de: "Collage auf Karopapier: BILDUNG in Erpresserbrief-Buchstaben, dann «statt» und ein Stundenplan mit durchgestrichenen Fächern, jeder Freitag mit STREIK markiert und rot eingekreist. Darunter ein Foto des Abendumzugs mit dem Banner «Jugend gegen Krieg und Krise!», Papiergesichter über den Menschen, «UNENTSCHULDIGT!» in Rot und ein Schnipsel mit der Piratenflagge. Unten BOMBEN, violett durchgestrichen.",
                    },
                    width: 2100,
                    height: 2970,
                    title: "1. Bildung statt Bomben",
                    details: [
                        {
                            label: { en: "Idea", de: "Idee" },
                            text: {
                                en: "A school timetable where music, art and theatre are crossed out and every Friday says “STREIK”. Below it are my photo of the march and a scrap of the pirate flag. A teacher's red pen marks the strike as “unentschuldigt” (unexcused), the school's view of a day when students were learning something else. The word “Bomben” is crossed out in purple.",
                                // DRAFT – Tristan to confirm
                                de: "Ein Stundenplan, in dem Musik, Bildnerisches Gestalten und Theater durchgestrichen sind und an jedem Freitag «STREIK» steht. Darunter mein Foto vom Umzug und ein Schnipsel der Piratenflagge. Ein roter Lehrerstift markiert den Streik als «unentschuldigt», so sieht die Schule einen Tag, an dem die Schülerinnen und Schüler etwas anderes gelernt haben. Das Wort «Bomben» ist violett durchgestrichen.",
                            },
                        },
                    ],
                },
                {
                    src: "/collages/Jugendstreik_2_Gen_Z.png",
                    alt: {
                        en: "Black collage: the pirate flag in colour, with red flags around it, above a black-and-white crowd whose faces are covered with drawn paper faces. Typewriter strips read “Ihr nennt uns die Zukunft.” and “Wir sind aber”, then JETZT DA. on purple.",
                        de: "Schwarze Collage: die Piratenflagge in Farbe, rundherum rote Fahnen, über einer schwarz-weissen Menge, deren Gesichter mit gezeichneten Papiergesichtern verdeckt sind. Schreibmaschinenstreifen: «Ihr nennt uns die Zukunft.» und «Wir sind aber», dann JETZT DA. auf Violett.",
                    },
                    width: 2100,
                    height: 2970,
                    title: "2. Gen Z",
                    details: [
                        {
                            label: { en: "Idea", de: "Idee" },
                            text: {
                                en: "The pirate flag, the symbol of Gen Z protests worldwide, in colour above a black-and-white crowd. The text strips say: “Ihr nennt uns die Zukunft. Wir sind aber jetzt da.” (You call us the future. But we're here now.)",
                                // DRAFT – Tristan to confirm
                                de: "Die Piratenflagge, das Symbol der Gen-Z-Proteste weltweit, in Farbe über einer schwarz-weissen Menge. Auf den Textstreifen steht: «Ihr nennt uns die Zukunft. Wir sind aber jetzt da.»",
                            },
                        },
                    ],
                },
                {
                    src: "/collages/Jugendstreik_3_Wer_schuetzt_unsere_Zukunft.png",
                    alt: {
                        en: "Collage torn in two: the pirate flag above, the crowd in red smoke with flags below, people covered with paper faces. In the light gap between them: “Echte Sicherheit statt Aufrüstung” on black and red strips. Ransom-note letters ask “Wer schützt unsere Zukunft?”",
                        de: "Collage, in zwei Teile gerissen: oben die Piratenflagge, unten die Menge in rotem Rauch mit Fahnen, die Menschen mit Papiergesichtern verdeckt. In der hellen Lücke dazwischen: «Echte Sicherheit statt Aufrüstung» auf schwarzen und roten Streifen. Erpresserbrief-Buchstaben fragen «Wer schützt unsere Zukunft?»",
                    },
                    width: 2100,
                    height: 2970,
                    title: "3. Wer schützt unsere Zukunft?",
                    details: [
                        {
                            label: { en: "Idea", de: "Idee" },
                            text: {
                                en: "Two of my photos torn apart: the pirate flag above, the crowd in smoke below. In the gap is a demand from the march: “Echte Sicherheit statt Aufrüstung” (real security instead of rearmament). The headline asks who actually protects our future.",
                                // DRAFT – Tristan to confirm
                                de: "Zwei meiner Fotos, auseinandergerissen: oben die Piratenflagge, unten die Menge im Rauch. In der Lücke steht eine Forderung vom Umzug: «Echte Sicherheit statt Aufrüstung». Die Überschrift fragt, wer unsere Zukunft eigentlich schützt.",
                            },
                        },
                    ],
                },
            ],
            // DRAFT – Tristan to confirm (Tristan's process note, shortened to the credit line)
            credit: {
                en: "Photos: my own, Jugendstreik Zürich, 20.11.2026. Faces made unrecognizable to protect the people shown. Collages, paper faces and comic banner made in Photopea.",
                de: "Fotos: meine eigenen, Jugendstreik Zürich, 20.11.2026. Gesichter unkenntlich gemacht, um die gezeigten Menschen zu schützen. Collagen, Papiergesichter und Comic-Banner in Photopea gemacht.",
            },
        },
        {
            // DRAFT – Tristan to confirm
            // DRAFT – Tristan to confirm; was: title: { en: "History collages", de: "Geschichts-Collagen" },
            title: { en: "History", de: "Geschichte" },
            intro: "TODO: one sentence: which moments in history, and what you used.",
            pieces: [
                { slot: "History collage", caption: "TODO: caption" },
                { slot: "History collage", caption: "TODO: caption" },
            ],
        },
        {
            // DRAFT – Tristan to confirm
            title: { en: "Process", de: "Prozess" },
            intro: "TODO: one sentence about how a piece starts on paper.",
            // the four pencil sketches from the album (they're also on the album page). TODO: keep 1–2 here.
            pieces: [
                {
                    src: "/work/album-artwork/sketch-faces.webp",
                    alt: {
                        en: "Pencil sketch: two faces in profile look at each other in front of grid walls, with the word Maske above them",
                        de: "Bleistiftskizze: zwei Gesichter im Profil schauen sich vor Gitterwänden an, darüber das Wort Maske",
                    },
                    width: 967,
                    height: 854,
                    caption: { en: "Face to face, pencil", de: "Gegenüber, Bleistift" },
                },
                {
                    src: "/work/album-artwork/sketch-street.webp",
                    alt: {
                        en: "Pencil sketch: a road with street lamps, two masked faces in profile and the word Maske in the middle",
                        de: "Bleistiftskizze: eine Strasse mit Lampen, zwei maskierte Gesichter im Profil und in der Mitte das Wort Maske",
                    },
                    width: 774,
                    height: 756,
                    caption: { en: "Street, pencil", de: "Strasse, Bleistift" },
                },
                {
                    src: "/work/album-artwork/sketch-portrait.webp",
                    alt: {
                        en: "Pencil sketch: a face seen from the front, split by a vertical line, inside two circles",
                        de: "Bleistiftskizze: ein Gesicht von vorne, durch eine senkrechte Linie geteilt, in zwei Kreisen",
                    },
                    width: 910,
                    height: 808,
                    caption: { en: "Split face, pencil", de: "Geteiltes Gesicht, Bleistift" },
                },
                {
                    src: "/work/album-artwork/sketch-rings.webp",
                    alt: {
                        en: "Pencil sketch: rings like on a disc, with the letters of Maske running from top to bottom",
                        de: "Bleistiftskizze: Ringe wie auf einer Disc, die Buchstaben von Maske laufen von oben nach unten",
                    },
                    width: 728,
                    height: 723,
                    caption: { en: "Rings, pencil", de: "Ringe, Bleistift" },
                },
                { slot: "Photo: cutouts on the table, or a sketchbook spread" },
                // The zine spread's file was removed from public/, so it's left out for now:
                // {
                //     src: "/work/album-artwork/zine-spread.webp",
                //     alt: {
                //         en: "Black-and-white zine spread with torn typewriter text, handwritten lyrics, film strips, crowd photos and strips of blue tape over the eyes",
                //         de: "Schwarz-weisse Zine-Doppelseite mit gerissenem Schreibmaschinentext, handgeschriebenen Songzeilen, Filmstreifen, Konzertfotos und blauem Klebeband über den Augen",
                //     },
                //     width: 1812,
                //     height: 1290,
                //     caption: { en: "Zine spread with lyrics by Negative Approach and Descendents", de: "Zine-Doppelseite mit Songtexten von Negative Approach und Descendents" },
                // },
            ],
        },
    ],

    reflection: {
        text: ["TODO: what does drawing first change about the things you make?"],
    },
}

export default drawings

// Old Jugendstreik series (old collages, SRF source photos), replaced in Dec 2026. Kept for reference:
/*
        // Replaces the "Reacting to the world" slots. Text: Tristan's own (EN), DE is a draft.
        // All source photos are SRF's, none are mine. Removed from the intro: "I took part myself and photographed the march."
        // TODO: the PNGs are 12–13 MB each. A WebP copy (about 2000 px high) would load much faster.
        {
            // DRAFT – Tristan to confirm: series name from the brief; was: title: "Jugendstreik, 20.11.2026" (now the small line under it)
            title: { en: "Reacting to the world", de: "Auf die Welt reagieren" },
            subtitle: "Jugendstreik, 20.11.2026",
            intro: [
                {
                    en: "On 20 November 2026, young people in about ten Swiss cities went on strike against rising military spending and cuts to education, health and climate protection. It was part of an international youth strike under the slogan “Fight for our future, not their wars!”. In this series I turn the day into three collages. Each one uses a different visual language and asks a different question about security, education and who gets to talk about the future.",
                    // DRAFT – Tristan to confirm
                    de: "Am 20. November 2026 streikten Jugendliche in rund zehn Schweizer Städten gegen steigende Militärausgaben und Kürzungen bei Bildung, Gesundheit und Klimaschutz. Es war Teil eines internationalen Jugendstreiks unter dem Motto «Fight for our future, not their wars!». In dieser Serie mache ich aus dem Tag drei Collagen. Jede hat eine eigene Bildsprache und stellt eine andere Frage zu Sicherheit, Bildung und dazu, wer über die Zukunft reden darf.",
                },
            ],
            pieces: [
                {
                    src: "/collages/Jugendstreik_1_Bildung_statt_Bomben.png",
                    alt: {
                        en: "Collage like a page from a school notebook: BILDUNG in ransom-note letters over a halftone photo of buildings, then “statt” and a school timetable with crossed-out subjects and STREIK on every Friday. Below it, a red cardboard tank with the sign “Krieg dem Krieg”, circled in red pen and marked “Thema verfehlt!”. At the bottom, BOMBEN crossed out with purple tape.",
                        de: "Collage wie eine Seite aus einem Schulheft: BILDUNG in Erpresserbrief-Buchstaben über einem Rasterfoto von Häusern, dann «statt» und ein Stundenplan mit durchgestrichenen Fächern und STREIK an jedem Freitag. Darunter ein roter Kartonpanzer mit dem Schild «Krieg dem Krieg», rot eingekreist und mit «Thema verfehlt!» markiert. Unten BOMBEN, mit violettem Klebeband durchgestrichen.",
                    },
                    width: 2100,
                    height: 2970,
                    title: "1. Bildung statt Bomben",
                    details: [
                        {
                            label: { en: "Background", de: "Hintergrund" },
                            text: {
                                en: "One of the main demands was to stop the planned increase of the army budget while schools and universities face cuts. Several signs at the march read “Bildung statt Bomben” (Education instead of bombs). Protesters also built a cardboard tank with the sign “Krieg dem Krieg” (War on war).",
                                // DRAFT – Tristan to confirm
                                de: "Eine der wichtigsten Forderungen war, die geplante Erhöhung des Armeebudgets zu stoppen, während bei Schulen und Hochschulen gespart wird. Auf mehreren Schildern stand «Bildung statt Bomben». Demonstrierende bauten auch einen Kartonpanzer mit dem Schild «Krieg dem Krieg».",
                            },
                        },
                        {
                            label: { en: "Idea", de: "Idee" },
                            text: {
                                en: "The collage looks like a page from a school notebook. The cardboard tank breaks into a school timetable where subjects like music, art and theatre are crossed out, and every Friday lesson is replaced by “STREIK”. A red teacher's pen circles the tank and marks it “Thema verfehlt!” (Missed the point), as if the government handed in a bad essay. The word “Bomben” is crossed out with purple.",
                                // DRAFT – Tristan to confirm
                                de: "Die Collage sieht aus wie eine Seite aus einem Schulheft. Der Kartonpanzer bricht in einen Stundenplan, in dem Fächer wie Musik, Bildnerisches Gestalten und Theater durchgestrichen sind und jede Freitagslektion durch «STREIK» ersetzt ist. Ein roter Lehrerstift kreist den Panzer ein und schreibt «Thema verfehlt!» daneben, als hätte die Regierung einen schlechten Aufsatz abgegeben. Das Wort «Bomben» ist violett durchgestrichen.",
                            },
                        },
                        {
                            label: { en: "Visual language", de: "Bildsprache" },
                            text: {
                                en: "Grid paper, ransom-note letters, halftone print, red correction pen, purple tape.",
                                // DRAFT – Tristan to confirm
                                de: "Karopapier, Erpresserbrief-Buchstaben, Rasterdruck, roter Korrekturstift, violettes Klebeband.",
                            },
                        },
                        {
                            label: { en: "Process", de: "Prozess" },
                            text: "TODO: describe your steps, e.g. I started from a layered draft and reworked it in Photopea. I replaced the timetable with my real school subjects, wrote “Thema verfehlt!” by hand and scanned it, and adjusted the position and size of the cutouts.",
                        },
                    ],
                },
                {
                    src: "/collages/Jugendstreik_2_Gen_Z.png",
                    alt: {
                        en: "Black punk-zine collage: torn black-and-white photocopies of the march seen from behind, a purple and yellow graffiti banner reading GEN Z, and a cardboard sign “Eat the rich, not animals”. Typewriter strips read “Ihr nennt uns die Zukunft. Wir sind aber jetzt da.”, with JETZT DA on purple.",
                        de: "Schwarze Punk-Zine-Collage: gerissene Schwarz-Weiss-Kopien des Umzugs von hinten, ein violett-gelbes Graffiti-Banner mit GEN Z und ein Kartonschild «Eat the rich, not animals». Schreibmaschinenstreifen: «Ihr nennt uns die Zukunft. Wir sind aber jetzt da.», JETZT DA auf Violett.",
                    },
                    width: 2100,
                    height: 2970,
                    title: "2. Gen Z",
                    details: [
                        {
                            label: { en: "Background", de: "Hintergrund" },
                            text: {
                                en: "Many of the protesters were pupils, apprentices and students. Banners and signs used the language of their generation: graffiti lettering, “Gen Z” and slogans like “Eat the rich, not animals”. Young people are often called “the future”, but during the strike they demanded to be heard now.",
                                // DRAFT – Tristan to confirm
                                de: "Viele der Demonstrierenden waren Schülerinnen und Schüler, Lernende und Studierende. Banner und Schilder sprachen die Sprache ihrer Generation: Graffiti-Schrift, «Gen Z» und Sprüche wie «Eat the rich, not animals». Junge Menschen werden oft «die Zukunft» genannt, aber am Streik verlangten sie, jetzt gehört zu werden.",
                            },
                        },
                        {
                            label: { en: "Idea", de: "Idee" },
                            text: {
                                en: "The colourful Gen Z banner bursts out of a black-and-white night scene of the march. Around it, text strips read: “Ihr nennt uns die Zukunft. Wir sind aber jetzt da.” (You call us the future. But we're here now.) The contrast between loud colour and grey photocopies shows a generation that refuses to wait.",
                                // DRAFT – Tristan to confirm
                                de: "Das farbige Gen-Z-Banner bricht aus einer schwarz-weissen Nachtszene des Umzugs heraus. Rundherum stehen Textstreifen: «Ihr nennt uns die Zukunft. Wir sind aber jetzt da.» Der Kontrast zwischen lauter Farbe und grauen Fotokopien zeigt eine Generation, die nicht warten will.",
                            },
                        },
                        {
                            label: { en: "Visual language", de: "Bildsprache" },
                            text: {
                                en: "Punk zine, black background, torn photocopies, one colour accent (purple and yellow), typewriter text strips.",
                                // DRAFT – Tristan to confirm
                                de: "Punk-Zine, schwarzer Hintergrund, gerissene Fotokopien, ein Farbakzent (Violett und Gelb), Schreibmaschinen-Textstreifen.",
                            },
                        },
                        {
                            label: { en: "Process", de: "Prozess" },
                            text: "TODO: describe your steps, e.g. In Photopea I swapped the background scraps for other SRF photos of the march, converted them to black and white with high contrast, and rearranged the text strips.",
                        },
                        {
                            label: { en: "Note on faces", de: "Zu den Gesichtern" },
                            text: {
                                en: "Nobody is recognizable. I used views from behind, hoods and coarse print dots to protect the people who took part.",
                                // DRAFT – Tristan to confirm
                                de: "Niemand ist erkennbar. Ich habe Ansichten von hinten, Kapuzen und grobe Druckpunkte verwendet, um die Menschen zu schützen, die dabei waren.",
                            },
                        },
                    ],
                },
                {
                    src: "/collages/Jugendstreik_3_Wer_schuetzt_unsere_Zukunft.png",
                    alt: {
                        en: "Red and black collage torn in two: protesters with flags above, a line of police seen from behind below. In the white gap between them lies a banner with roses and a fence reading “Echte Sicherheit statt Aufrüstung”. Ransom-note letters ask “Wer schützt unsere Zukunft?”",
                        de: "Rot-schwarze Collage, in zwei Teile gerissen: oben Demonstrierende mit Fahnen, unten eine Polizeikette von hinten. In der weissen Lücke dazwischen ein Banner mit Rosen und einem Zaun: «Echte Sicherheit statt Aufrüstung». Erpresserbrief-Buchstaben fragen «Wer schützt unsere Zukunft?»",
                    },
                    width: 2100,
                    height: 2970,
                    title: "3. Wer schützt unsere Zukunft?",
                    details: [
                        {
                            label: { en: "Background", de: "Hintergrund" },
                            text: {
                                en: "Most marches were peaceful, but in some cities, such as Basel and Lausanne, there were clashes with the police after the official demonstrations. One banner at the march read “Echte Sicherheit statt Aufrüstung” (Real security instead of rearmament).",
                                // DRAFT – Tristan to confirm
                                de: "Die meisten Umzüge waren friedlich, aber in einigen Städten wie Basel und Lausanne kam es nach den offiziellen Demonstrationen zu Zusammenstössen mit der Polizei. Auf einem Banner stand «Echte Sicherheit statt Aufrüstung».",
                            },
                        },
                        {
                            label: { en: "Idea", de: "Idee" },
                            text: {
                                en: "The image is torn in two: the protesters above, a line of police below, both printed in red and black. In the white gap between them lies the rose banner. The question “Wer schützt unsere Zukunft?” (Who protects our future?) asks what “security” really means, and for whom.",
                                // DRAFT – Tristan to confirm
                                de: "Das Bild ist in zwei Teile gerissen: oben die Demonstrierenden, unten eine Polizeikette, beide in Rot und Schwarz gedruckt. In der weissen Lücke dazwischen liegt das Rosen-Banner. Die Frage «Wer schützt unsere Zukunft?» fragt, was «Sicherheit» eigentlich bedeutet, und für wen.",
                            },
                        },
                        {
                            label: { en: "Visual language", de: "Bildsprache" },
                            text: {
                                en: "Two-colour risograph look, torn paper edge as a border between two sides, ransom-note lettering.",
                                // DRAFT – Tristan to confirm
                                de: "Zweifarbiger Risografie-Look, gerissene Papierkante als Grenze zwischen zwei Seiten, Erpresserbrief-Buchstaben.",
                            },
                        },
                        {
                            label: { en: "Process", de: "Prozess" },
                            text: "TODO: describe your steps, e.g. In Photopea I adjusted the red tone, moved the banner and replaced the headline letters with ones I cut from magazines and scanned.",
                        },
                    ],
                },
            ],
            // DRAFT – Tristan to confirm (all source photos are from SRF)
            credit: { en: "Collages: Tristan Evans. Source photos: SRF.", de: "Collagen: Tristan Evans. Ausgangsfotos: SRF." },
        },
*/
