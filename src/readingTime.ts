import type { Project, Section } from "./content/types"
import { isTodo } from "./content/todo"
import type { Localized } from "./i18n"

const WORDS_PER_MINUTE = 200

/** Rough reading time in minutes: all text you see on the page, without image descriptions and TODOs. */
export function readingMinutes(project: Project, tx: (text: Localized) => string) {
    const fromSection = (s?: Section): (Localized | undefined)[] => [
        ...(s?.text ?? []),
        s?.quote?.kicker,
        s?.quote?.text,
        s?.quote?.note,
        s?.points?.title,
        ...(s?.points?.items.flatMap((item) => [item.title, item.text]) ?? []),
        s?.explore?.intro,
        s?.explore?.image.caption,
        ...(s?.explore?.spots.flatMap((spot) => [spot.name, spot.hook, spot.text]) ?? []),
        ...(s?.media?.map((item) => item.caption) ?? []),
    ]
    const texts = [
        project.question,
        project.summary,
        ...(project.gallery?.map((image) => image.caption) ?? []),
        ...[project.idea, project.research, project.process, project.prototype, project.outcome, project.testing, project.reflection].flatMap(fromSection),
    ]
    const words = texts
        .map((text) => (text ? tx(text) : ""))
        .filter((text) => text && !isTodo(text))
        .join(" ")
        .split(/\s+/).length
    return Math.ceil(words / WORDS_PER_MINUTE)
}
