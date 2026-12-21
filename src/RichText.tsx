import type { ReactNode } from "react"

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g
const MARK = /==([^=]+)==/g
const SAFE_URL = /^(https?:\/\/|mailto:|\/|#)/i

// ==words== in the content files: the markers are dropped, the words stay plain (no highlighting)
function withMarks(text: string): ReactNode[] {
    return [text.replace(MARK, "$1")]
}

/** Plain text with [label](url) links. Old ==highlight== markers are ignored. */
export default function RichText({ text }: { text: string }) {
    const parts: ReactNode[] = []
    let last = 0

    for (const match of text.matchAll(LINK)) {
        const [whole, label, url] = match
        const start = match.index ?? 0
        if (!SAFE_URL.test(url)) continue

        if (start > last) parts.push(...withMarks(text.slice(last, start)))
        const external = /^(https?:)?\/\//i.test(url)
        parts.push(
            <a
                key={start}
                className="rich-link"
                href={url}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
            >
                {label}
            </a>,
        )
        last = start + whole.length
    }

    if (last < text.length) parts.push(...withMarks(text.slice(last)))
    return <>{parts}</>
}
