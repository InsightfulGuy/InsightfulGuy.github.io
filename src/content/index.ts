import type { Project } from "./types"
import mergersmisfits from "./projects/mergersmisfits"
import album from "./projects/album"
import deskCompanion from "./projects/desk-companion"
import mediaLibrary from "./projects/media-library"
import drawings from "./projects/drawings"
import differentMinds from "./projects/different-minds"
import mapvent from "./projects/mapvent"

// The order on the site: strongest Interaction Design work first. The numbers follow this list.
// Different Minds moves up again once both test rounds are done.
const allProjects: Project[] = [deskCompanion, mapvent, mergersmisfits, album, mediaLibrary, differentMinds, drawings]

/** Drafts are only shown while running `npm run dev`. */
export const projects = allProjects.filter((p) => import.meta.env.DEV || !p.draft)

export const MAX_WORKS = 12

if (import.meta.env.DEV) {
    if (allProjects.length > MAX_WORKS) {
        console.warn(
            `[portfolio] ${allProjects.length} works listed, but ZHdK allows at most ${MAX_WORKS}.`,
        )
    }
    const ids = new Set<string>()
    for (const p of allProjects) {
        if (ids.has(p.id)) console.warn(`[portfolio] Duplicate project id "${p.id}".`)
        ids.add(p.id)
    }

    // long texts are only flagged, never cut: reviewers scan, so aim for ~120 words per section
    const en = (v: unknown) => (typeof v === "string" ? v : ((v as { en?: string } | undefined)?.en ?? ""))
    const words = (s: string) => s.split(/\s+/).filter(Boolean).length
    for (const p of allProjects) {
        for (const key of ["idea", "research", "process", "prototype", "outcome", "testing", "reflection"] as const) {
            const texts = (p[key]?.text ?? []).map(en).filter((t) => !t.trimStart().startsWith("TODO"))
            const n = words(texts.join(" "))
            if (n > 120) console.warn(`[portfolio] ${p.id} / ${key}: ${n} words (aim for ~120)`)
        }
    }

    // Drawings & Collage counts as one work: 8 to 10 pieces, warn under 6 or over 12 (slots don't count)
    for (const p of allProjects) {
        if (!p.series) continue
        const n = p.series.flatMap((s) => s.pieces).filter((x) => !("slot" in x)).length
        if (n < 6 || n > 12) console.warn(`[portfolio] ${p.id}: ${n} pieces in the series (aim for 8–10, at least 6, at most 12)`)
    }

    // ==words== no longer highlights anything (shown as plain text), so list where it's still used
    const marked: string[] = []
    const walk = (v: unknown, path: string) => {
        if (typeof v === "string") {
            const hits = v.match(/==[^=]+==/g)
            if (hits) marked.push(`${path}: ${hits.join(", ")}`)
        } else if (v && typeof v === "object") {
            for (const [k, x] of Object.entries(v)) walk(x, `${path}.${k}`)
        }
    }
    for (const p of allProjects) walk(p, p.id)
    if (marked.length) console.warn(`[portfolio] ==highlight== markers left (they show as plain text now):\n${marked.join("\n")}`)
}

export type { Project } from "./types"