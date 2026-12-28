import type { Project } from "../types"

// Media for this project goes in public/work/desk-companion/
const deskCompanion: Project = {
    id: "desk-companion",
    title: "Desk Companion",
    type: { en: "Object · App", de: "Objekt · App" },
    context: "TODO: context: free time, school or apprenticeship?",
    summary: {
        en: "A calm routine companion on an old phone: medication, leaving on time, what's next.",
        de: "Ein ruhiger Begleiter für den Alltag auf einem alten Handy: Medikamente, rechtzeitig losgehen, was als Nächstes kommt.",
    },
    // only visible in `npm run dev` until it's filled in; remove this line to publish it
    draft: true,
    status: "wip",
    question: "TODO: the human question, e.g. how can something remind you without stressing you?",
    signals: ["physical", "screen"],
    role: "TODO: what did you do?",
    forWhom: "TODO: who is it for?",
    testedWith: "TODO: who lived with it, and for how long?",
    tools: ["TODO: which tools and which old phone?"],
    timeSpan: "TODO: from when to when?",

    idea: { text: ["TODO: where does the idea come from? Which moment in your day goes wrong without it?"] },
    research: { text: ["TODO: talk to or watch 3 to 5 people. How do they remember things today? Keep quotes anonymous."] },
    // the demo always uses invented example medication, never real data
    process: {
        text: ["TODO: sketches, a paper version, different places on the desk. What did you decide, and why?"],
        // process strip: replace each slot with the real image when you have it
        media: [
            { type: "slot", label: "Sketches of the four moments" },
            { type: "slot", label: "Figma screens" },
            { type: "slot", label: "The phone on its stand" },
            { type: "slot", label: "Someone at their desk (no face needed)" },
        ],
    },
    outcome: { text: ["TODO: photo of it standing on a desk, plus a short video or a playable demo."] },
    testing: { text: ["TODO: what did people do, what surprised you, what did you change?"] },
    reflection: { text: ["TODO: what worked, what didn't, what would you do differently?"] },
}

export default deskCompanion
