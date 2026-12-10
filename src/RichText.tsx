import type { ReactNode } from "react"

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g
const MARK = /==([^=]+)==/g
const SAFE_URL = /^(https?:\/\/|mailto:|\/|#)/i

// ==words== -> highlighter mark
function withMarks(text: string, keyBase: number): ReactNode[] {
    const out: ReactNode[] = []
    let last = 0
    for (const m of text.matchAll(MARK)) {
        const start = m.index ?? 0
        if (start > last) out.push(text.slice(last, start))
        out.push(<mark key={`${keyBase}-${start}`}>{m[1]}</mark>)
        last = start + m[0].length
    }
    if (last < text.length) out.push(text.slice(last))
    return out
}

/** Plain text with [label](url) links and ==highlights==. */
export default function RichText({ text }: { text: string }) {
    const parts: ReactNode[] = []
    let last = 0

    for (const match of text.matchAll(LINK)) {
        const [whole, label, url] = match
        const start = match.index ?? 0
        if (!SAFE_URL.test(url)) continue

        if (start > last) parts.push(...withMarks(text.slice(last, start), last))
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

    if (last < text.length) parts.push(...withMarks(text.slice(last), last))
    return <>{parts}</>
}
