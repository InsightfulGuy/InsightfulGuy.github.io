import { useEffect, useState } from "react"

/*
 * Hash-based routes (GitHub Pages can't serve real sub-paths for a single-page app):
 *   #/                 home
 *   #/work/<id>        project page
 *   #/about            about page
 *   #work, #contact ...  home, scrolled to that section
 * Old links (#project=<id>) are redirected to #/work/<id>.
 * Renamed projects keep their old link working via ALIASES.
 */

export type Route = { name: "home"; anchor?: string } | { name: "about" } | { name: "project"; id: string }

const WORK_PREFIX = "#/work/"
const LEGACY_PREFIX = "#project="

// old id -> new id
const ALIASES: Record<string, string> = {
    "zuri-tonight": "mapvent",
    "album-artwork": "album", // merged into one project
    "music-video": "album",
}

export const workHref = (id: string) => `${WORK_PREFIX}${encodeURIComponent(id)}`

function parse(hash: string): Route {
    if (hash.startsWith(WORK_PREFIX)) {
        return { name: "project", id: decodeURIComponent(hash.slice(WORK_PREFIX.length)) }
    }
    if (hash.startsWith(LEGACY_PREFIX)) {
        return { name: "project", id: decodeURIComponent(hash.slice(LEGACY_PREFIX.length)) }
    }
    if (hash === "#/about") return { name: "about" }
    if (hash === "" || hash === "#" || hash === "#/") return { name: "home" }
    return { name: "home", anchor: decodeURIComponent(hash.slice(1)) }
}

function redirectLegacy() {
    const route = parse(window.location.hash)
    if (route.name !== "project") return
    const id = ALIASES[route.id] ?? route.id
    // fixes both #project=<id> and renamed ids, without adding a history entry
    if (window.location.hash !== workHref(id)) {
        history.replaceState(null, "", `${window.location.pathname}${window.location.search}${workHref(id)}`)
    }
}

export function useRoute(): Route {
    const [route, setRoute] = useState<Route>(() => {
        redirectLegacy()
        return parse(window.location.hash)
    })

    useEffect(() => {
        const onChange = () => {
            redirectLegacy()
            setRoute(parse(window.location.hash))
        }
        window.addEventListener("hashchange", onChange)
        return () => window.removeEventListener("hashchange", onChange)
    }, [])

    return route
}
