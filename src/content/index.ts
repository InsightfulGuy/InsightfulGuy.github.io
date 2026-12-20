import type { Project } from "./types"
import mergersmisfits from "./projects/mergersmisfits"
import album from "./projects/album"
import deskCompanion from "./projects/desk-companion"
import mediaLibrary from "./projects/media-library"
import drawings from "./projects/drawings"
import differentMinds from "./projects/different-minds"
import mapvent from "./projects/mapvent"

// The order on the site: strongest Interaction Design work first. The numbers follow this list.
const allProjects: Project[] = [deskCompanion, mapvent, differentMinds, mergersmisfits, album, mediaLibrary, drawings]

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
}

export type { Project } from "./types"