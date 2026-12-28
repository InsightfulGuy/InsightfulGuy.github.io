import type { Project } from "./types"
import { isTodo } from "./todo"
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
        // context is needed for the tag line (type · context · year)
        const ctx = typeof p.context === "string" ? p.context : p.context?.en ?? ""
        if (!ctx.trim() || isTodo(ctx)) console.warn(`[portfolio] ${p.id}: context missing (e.g. "Freizeit", "Schule (VA)")`)
        ids.add(p.id)
    }

    // body text that's actually on the page (opener, quote, tested, learned, series texts; captions don't count).
    // Only flagged, never cut: aim for 100–200 words per project.
    const en = (v: unknown) => (typeof v === "string" ? v : ((v as { en?: string } | undefined)?.en ?? ""))
    const words = (s: string) => (s.trimStart().startsWith("TODO") ? 0 : s.split(/\s+/).filter(Boolean).length)
    const quoteOf = (p: Project) => [p.idea, p.process, p.prototype, p.outcome].find((s) => s?.quote)?.quote
    const counts: Record<string, number> = {}
    for (const p of allProjects) {
        const q = quoteOf(p)
        const parts = [
            en(p.intro ?? p.summary),
            en(p.thread),
            en(q?.text),
            en(q?.note),
            ...(p.testing?.text ?? []).map(en),
            ...(p.testing?.rounds ?? []).flatMap((r) => [r.who, r.did, r.changed].map(en)),
            ...(p.reflection?.text ?? []).map(en),
            ...(p.series ?? []).flatMap((s) => [
                ...(Array.isArray(s.intro) ? s.intro : s.intro ? [s.intro] : []).map(en),
                ...s.pieces.flatMap((x) => ("details" in x ? (x.details ?? []).map((d) => en(d.text)) : [])),
            ]),
        ]
        counts[p.id] = parts.reduce((n, s) => n + words(s), 0)
        if (counts[p.id] > 200) console.warn(`[portfolio] ${p.id}: ${counts[p.id]} words of body text (aim for 100–200)`)
    }
    console.info("[portfolio] words of body text per project:", counts)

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