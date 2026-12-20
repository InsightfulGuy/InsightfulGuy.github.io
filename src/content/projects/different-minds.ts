import type { Project } from "../types"

// Media for this project goes in public/work/different-minds/
// People are only P1, P2 and P3 here. No names, and nothing about a diagnosis.
const differentMinds: Project = {
    id: "different-minds",
    // TODO: I may rename it
    title: { en: "Designing my portfolio for different minds", de: "Mein Portfolio für verschiedene Köpfe gestalten" },
    type: { en: "Web · Inclusive design", de: "Web · Inklusives Design" },
    summary: {
        en: "TODO: what I made, in one or two sentences. Draft: This website, with a calm mode you can switch on.",
        de: "TODO: was ich gemacht habe, in ein bis zwei Sätzen. Entwurf: Diese Website, mit einem ruhigen Modus zum Einschalten.",
    },
    // only visible in `npm run dev`. Publish it after the tests, because `idea` says they happened.
    draft: true,
    status: "wip",
    question: {
        en: "How can my portfolio keep its personality and still be calm and readable for neurodivergent readers?",
        de: "Wie behält mein Portfolio seinen Charakter und bleibt trotzdem ruhig und lesbar für neurodivergente Menschen?",
    },
    signals: ["people", "screen"],
    role: "TODO: what did you do, and where did AI help?",
    forWhom: "TODO: who is it for?",
    testedWith: "TODO: after the tests, e.g. three friends (P1 to P3).",
    tools: ["React", "TypeScript", "CSS"],
    timeSpan: "TODO: from when to when?",

    idea: {
        text: [
            {
                en: "While building this portfolio, I researched how neurodivergent people read websites and tested my site with three friends. Since then, I check my work for it.",
                de: "Während ich dieses Portfolio gebaut habe, habe ich recherchiert, wie neurodivergente Menschen Websites lesen, und meine Seite mit drei Freunden getestet. Seither prüfe ich meine Arbeiten darauf.",
            },
        ],
    },
    research: { text: ["TODO: what the guidelines say, in 3 points. Sources: W3C (COGA) and the UK Home Office posters."] },
    process: {
        text: [
            "TODO: what my own check of the site found (docs/neurodivergent-audit.md).",
            "TODO: what P1 to P3 did in the first test, anonymised.",
            "TODO: what I changed because of it, and what I left as it was.",
        ],
        // TODO: before/after screenshots with calm mode on and off, as a "compare" block (see album.ts)
    },
    outcome: {
        text: [
            {
                en: "Try it yourself: switch on Calm mode at the top of the page.",
                de: "Probier es selbst aus: Schalte oben auf der Seite den ruhigen Modus ein.",
            },
            "TODO: before/after screenshots with calm mode on and off.",
        ],
    },
    testing: { text: ["TODO: the second test with P1 to P3, with calm mode on and off. What was different?"] },
    reflection: { text: ["TODO: what helped everyone, not only neurodivergent readers?"] },
}

export default differentMinds
