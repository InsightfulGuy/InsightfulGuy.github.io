import type { Localized } from "../i18n"
import type { Project } from "./types"
import { isVisible } from "./todo"

/** Short tag line: first part of the type · context · year. TODO parts only show in dev. */
export function tagParts(p: Project, tx: (t: Localized) => string): string[] {
    const type = tx(p.type).split(" · ")[0]
    const year = p.year ?? "TODO: year"
    // never crash on a missing field, show a TODO instead (dev only)
    const context = p.context ? tx(p.context) : "TODO: context"
    return [type, context, year].filter(isVisible)
}
