import type { Project } from "../types"

// Media for this project goes in public/work/music-video/
const musicVideo: Project = {
    id: "music-video",
    title: { en: "Musicvideo for in Depth-Project", de: "TODO: Musikvideo für Vertiefungsarbeit" },
    type: { en: "Music video", de: "Musikvideo" },
    summary: {
        en: "TODO: one or two sentences. Which song, what the video is about, what you did.",
        de: "TODO: ein bis zwei Sätze. Welcher Song, worum geht es im Video, was hast du gemacht.",
    },
    status: "wip",
    // only visible in `npm run dev` until it's filled in; remove this line to publish it
    draft: true,
    tags: [{ en: "Music video", de: "Musikvideo" }],
    links: [],

    idea: {
        text: [
            "TODO: where the idea came from. Which song is it, and why this one?",
            "TODO: what should the video feel like? Any references or a first sketch?",
        ],
    },

    process: {
        text: [
            "TODO: how you planned it, e.g. storyboard, shot list, locations.",
            "TODO: shooting day(s). Camera, lighting, what went wrong and how you fixed it.",
            "TODO: editing. Which program, how you cut to the music, colour grading.",
        ],
        media: [
            // Storyboard frame next to the final shot. Put both files in public/work/music-video/
            // and remove the comment markers.
            // {
            //     type: "compare",
            //     before: {
            //         src: "/work/music-video/storyboard-01.webp",
            //         alt: { en: "TODO: describe the storyboard sketch", de: "TODO: Storyboard-Skizze beschreiben" },
            //     },
            //     after: {
            //         src: "/work/music-video/shot-01.webp",
            //         alt: { en: "TODO: describe the final shot", de: "TODO: fertige Einstellung beschreiben" },
            //     },
            //     beforeLabel: { en: "Storyboard", de: "Storyboard" },
            //     afterLabel: { en: "Final shot", de: "Fertige Einstellung" },
            //     caption: { en: "TODO: what changed between plan and shot?", de: "TODO: Was hat sich zwischen Plan und Dreh verändert?" },
            // },
        ],
    },

    outcome: {
        text: ["TODO: the finished video. What are you happy with?"],
        media: [
            {
                type: "youtube",
                // TODO: upload the video to YouTube as "unlisted", then put its ID here.
                // The ID is the part after "watch?v=" in the link, e.g. youtube.com/watch?v=dQw4w9WgXcQ -> "dQw4w9WgXcQ".
                id: "VIDEO_ID",
                title: { en: "Musicvideo for in Depth-Project", de: "Musikvideo für Vertiefungsarbeit" },
            },
        ],
    },

    research: {
        text: ["TODO: who was involved (band, actors, camera, help on set) and what each person did."],
    },

    reflection: {
        text: ["TODO: what you learned, and what you would do differently next time."],
    },
}

export default musicVideo
