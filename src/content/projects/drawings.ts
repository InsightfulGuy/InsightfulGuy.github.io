import type { Project } from "../types"

// New drawings go in public/work/drawings/, with one entry each in `gallery`
const drawings: Project = {
    id: "drawings",
    title: { en: "Drawings & Collage", de: "Zeichnungen & Collagen" },
    type: { en: "Drawing · Collage", de: "Zeichnung · Collage" },
    summary: {
        en: "Doodles, collages and zine pages: the things I make without a plan. This is where my visual style comes from.",
        de: "Doodles, Collagen und Zine-Seiten: die Dinge, die ich ohne Plan mache. Hier entsteht mein visueller Stil.",
    },
    question: {
        en: "What happens on paper before I know what I'm making?",
        de: "Was passiert auf dem Papier, bevor ich weiss, was ich mache?",
    },
    signals: ["physical"],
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
    layout: "gallery",

    idea: {
        text: [
            {
                en: "Paper is my thinking tool. These pencil sketches started as faces, roads and rings, and became ideas for [my album cover](#/work/album). Mergers & Misfits also started as doodles in my notebook.",
                de: "Papier ist mein Denkwerkzeug. Diese Bleistiftskizzen fingen mit Gesichtern, Strassen und Ringen an und wurden zu Ideen für [mein Albumcover](#/work/album). Auch Mergers & Misfits hat mit Kritzeleien in meinem Notizbuch angefangen.",
            },
            "TODO: add more drawings that have nothing to do with the album, e.g. doodles and game characters.",
        ],
    },

    gallery: [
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
        {
            src: "/work/album-artwork/zine-spread.webp",
            alt: {
                en: "Black-and-white zine spread with torn typewriter text, handwritten lyrics, film strips, crowd photos and strips of blue tape over the eyes",
                de: "Schwarz-weisse Zine-Doppelseite mit gerissenem Schreibmaschinentext, handgeschriebenen Songzeilen, Filmstreifen, Konzertfotos und blauem Klebeband über den Augen",
            },
            width: 1812,
            height: 1290,
            caption: { en: "Zine spread with lyrics by Negative Approach and Descendents", de: "Zine-Doppelseite mit Songtexten von Negative Approach und Descendents" },
        },
    ],

    reflection: {
        text: ["TODO: what does drawing first change about the things you make?"],
    },
}

export default drawings
