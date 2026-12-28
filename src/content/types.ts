import type { Localized } from "../i18n"

export type Image = {
    /** Path from the public/ folder, without "public", e.g. "/work/mergers-misfits/sheet.webp". */
    src: string
    /** Describe what's in the image (for screen readers). Required. */
    alt: Localized
    /** Pixel size of the file. Optional, but stops the page from jumping while loading. */
    width?: number
    height?: number
    /** Optional bigger/original version, offered as "Full resolution" link. */
    full?: string
    /**
     * Album only: a short audio file of MY OWN music, e.g. "/work/album/snippet.mp3".
     * Adds a small play button on the image. Never autoplays.
     */
    snippet?: string
}

/**
 * A hand-drawn note on top of an image, e.g. an arrow or a scribbled comment.
 * top/left/width are in % of the image, so it scales with it.
 */
export type HandNote = {
    /** Transparent scan from public/hand/, e.g. "/hand/note-arrow.webp". */
    src: string
    width: number
    top: number
    left: number
    /** Degrees. */
    rotate?: number
    /** Real pixel size of the file [width, height]. Optional. */
    size?: [number, number]
}

type MediaKind =
    | ({ type: "image"; caption?: Localized; notes?: HandNote[] } & Image)
    | {
    type: "video"
    src: string
    /** Still image shown before the video plays. */
    poster?: string
    width?: number
    height?: number
    caption?: Localized
}
    | { type: "audio"; src: string; caption?: Localized }
    | { type: "youtube"; id: string; title: Localized; caption?: Localized }
    | {
    /**
     * Anything playable in a frame: a web export of a game placed in public/,
     * an itch.io embed URL, a Figma prototype embed, ...
     * For files in public/, use the full path ending in index.html.
     */
    type: "embed"
    src: string
    title: Localized
    /** CSS aspect ratio, e.g. "16 / 9" (default) or "4 / 3". */
    aspectRatio?: string
    caption?: Localized
    /** Screenshot shown while the frame loads, and instead of it if it doesn't load. */
    fallback?: Image
    /** Link for "Open the app". Default: src. */
    openUrl?: string
}
    | {
    /** Two images side by side, e.g. storyboard vs. final shot. Stacked on small screens. */
    type: "compare"
    before: Image
    after: Image
    /** Shown as text above each image, e.g. "Storyboard" / "Final shot". */
    beforeLabel: Localized
    afterLabel: Localized
    caption?: Localized
}
    | {
    /**
     * A picture I still have to add. Shows as a dashed box with the label in `npm run dev`,
     * nothing at all on the live site. Replace it with the real media item when it exists.
     */
    type: "slot"
    /** What goes here, e.g. "Phone screenshot: the map". */
    label: Localized
    /** What it will be, so the box has the right shape. Default "image". */
    kind?: "image" | "video" | "audio" | "compare" | "annotated"
    caption?: Localized
}
    | ({
    /**
     * An image with short labels on it, e.g. "the button that moved".
     * x/y are in % of the image. On phones the labels become numbers with a list below.
     */
    type: "annotated"
    labels: { x: number; y: number; text: Localized }[]
    caption?: Localized
} & Image)

/** Any media item can carry a note for me. It shows under the caption in `npm run dev` only. */
export type Media = MediaKind & { todo?: string }

/** Colour of a card or badge. All from the site palette. */
export type Tone = "sand" | "soft" | "rust" | "olive" | "ink"

/** One big highlighted sentence, shown after the paragraphs. */
export type Quote = {
    /** Small label above, e.g. "My main design rule". */
    kicker?: Localized
    text: Localized
    /** Optional normal-size sentence below. */
    note?: Localized
}

/** Short numbered cards instead of a long sentence with lots of "·". */
export type Points = {
    title?: Localized
    items: { title: Localized; text?: Localized }[]
}

/** A clickable area on an explorer image, e.g. one character in a lineup. */
export type Spot = {
    name: Localized
    /** Badge, e.g. "Worker" or "Boss". */
    kind: Localized
    tone?: Tone
    /** Second, outlined badge, e.g. "Can be freed". */
    status?: Localized
    /** First line, a bit bigger. */
    hook: Localized
    text: Localized
    /** Area on the image in % of its size: [left, top, width, height]. */
    box: [number, number, number, number]
    /** Where the number dot goes, in % of the image: [x, y]. Pick an empty spot. Default: top-right of the box. */
    dot?: [number, number]
}

/** Image with spots: hover (mouse) or tap (touch) a spot to show its text. */
export type Explorer = {
    intro?: Localized
    image: Image & { caption?: Localized }
    spots: Spot[]
}

/** One test session on the Testing page. Keep people anonymous: "P1", "3 friends". */
export type TestRound = {
    who: Localized
    /** What they did or tried. */
    did: Localized
    /** What I changed afterwards. */
    changed: Localized
    before?: Image
    after?: Image
    /** Photos or clips from the session. Each needs a caption. */
    media?: Media[]
}

/** Order on the page: media (3+ images become a process strip), text, quote, points, explorer. */
export type Section = {
    /** Paragraphs. Keep them short: the pictures above carry the section. (==words== is ignored, no highlighting.) */
    text?: Localized[]
    quote?: Quote
    points?: Points
    explore?: Explorer
    media?: Media[]
    /** Testing page only: one block per session. */
    rounds?: TestRound[]
}

/** "wip" shows a small "Work in progress" label. "done" (or leaving it out) shows nothing. */
export type Status = "wip" | "done"

/** What a project is made of. Shown as small icons on the card and the project page. */
export type Signal = "people" | "physical" | "screen" | "sound"

export type ProjectLink = { label: Localized; url: string }

export type GalleryImage = Image & {
    caption?: Localized
    /** Song or genre as text only, e.g. "→ Starman". Shows on hover / first tap. No audio. */
    soundsLike?: Localized
    /** A piece with its own title and text blocks is shown big, image beside the text. */
    title?: Localized
    details?: { label: Localized; text: Localized }[]
}

/** A drawing or collage I still have to add: dashed box in dev, nothing on the live site. */
export type PieceSlot = { slot: Localized; caption?: Localized; soundsLike?: Localized }

/** A small series on the Drawings page: title, intro, then the pieces. */
export type Series = {
    title: Localized
    /** Paragraphs under the title. Keep it short. */
    intro?: Localized | Localized[]
    pieces: (GalleryImage | PieceSlot)[]
    /** Small line under the title, e.g. "Jugendstreik, 20.11.2026". */
    subtitle?: Localized
    /** Small line under the pieces, e.g. where the source photos come from. */
    credit?: Localized
}

export type Project = {
    /** Used in the URL (#/work/<id>) and as the media folder name. Lowercase, no spaces. */
    id: string
    title: Localized
    /** Short label, e.g. "2D game" or "Music". */
    type: Localized
    /** One or two sentences, shown at the top of the page. */
    summary: Localized
    /** Opener: 2–3 sentences, max ~60 words with the tag line. Without one, the summary is used. */
    intro?: Localized
    /** One secondary colour for this project's small marks (the star, the Process line). Default: none. */
    tint?: "red" | "yellow" | "blue" | "olive"
    /** One-line human question the project explores. Shown on the card and in "At a glance". */
    question?: Localized
    /** Note for me, shown under the question in `npm run dev` only. */
    todo?: string
    signals?: Signal[]
    year?: string
    /** What you did, e.g. "Concept, code, art and music". */
    role?: Localized
    /** "At a glance" box. Missing or TODO fields stay hidden on the live site. */
    forWhom?: Localized
    testedWith?: Localized
    tools?: string[]
    /** e.g. "January to March 2026". Shown as "Duration". */
    timeSpan?: Localized
    /** Fact box: what it's for, in a few words. */
    purpose?: Localized
    /** Where it was made, keyword-style: "Free time", "School (VA)", "Apprenticeship/free time". Shown in the tag line (type · context · year) on the page and in the contents. */
    context: Localized
    /** Fact box: "Solo" or "Team of 3", ... */
    team?: Localized
    /** Lead picture or video, right under the title so it's on the first screen. Without one, the thumbnail is used. */
    hero?: Media
    status?: Status
    tags?: Localized[]
    /** Image on the overview card. Without one, a plain tile with the number is shown. */
    thumbnail?: Image
    /** Which part of a wide cover stays visible in the project page banner, e.g. "50% 30%". Default: centre. */
    bannerPosition?: string
    links?: ProjectLink[]

    /** All sections are optional. Empty ones are not shown. */
    idea?: Section
    /** Who you talked to or observed, and what you learned. Keep quotes anonymous. */
    research?: Section
    process?: Section
    /** Something people can try: clickable mock-up, first build, paper prototype. */
    prototype?: Section
    outcome?: Section
    /** What people did, what surprised you, what you changed. */
    testing?: Section
    reflection?: Section

    /** "gallery" adds an image grid with an enlarged view (for drawings, collages, ...). */
    layout?: "default" | "gallery"
    gallery?: GalleryImage[]
    /** Drawings page: small series instead of one loose gallery. Used instead of `gallery` when set. */
    series?: Series[]

    /** One sentence: how image, sound and interaction connect here. Quiet line under the question. Hidden if empty. */
    thread?: Localized

    /** true = only visible while running `npm run dev`, hidden on the live site. */
    draft?: boolean
}