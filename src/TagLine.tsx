import type { Project } from "./content/types"
import { useLang } from "./i18n"
import { isTodo } from "./content/todo"
import { tagParts } from "./content/tagline"

/** type · context · year, joined with dots. TODO parts look like TODOs in dev. */
export default function TagLine({ project }: { project: Project }) {
    const { tx } = useLang()
    return (
        <>
            {tagParts(project, tx).map((part, i) => (
                <span key={i} className={isTodo(part) ? "todo" : undefined}>
                    {i > 0 && " · "}
                    {part}
                </span>
            ))}
        </>
    )
}
