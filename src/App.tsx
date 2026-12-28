import { useEffect, useRef, useState } from "react"
import Home from "./Home"
import About from "./About"
import ProjectPage from "./ProjectPage"
import { useCalm } from "./calm"
import { useDark } from "./dark"
import { LANGS, useLang } from "./i18n"
import { useRoute } from "./router"

// in the footer as plain text, so it can be copied
const EMAIL = "tristan.evans@bluewin.ch"

function LangSwitch() {
    const { lang, setLang, t } = useLang()
    return (
        <div className="lang-switch" role="group" aria-label={t("langLabel")}>
            {LANGS.map((l) => (
                <button
                    key={l}
                    type="button"
                    lang={l}
                    aria-pressed={lang === l}
                    onClick={() => setLang(l)}
                >
                    {l.toUpperCase()}
                </button>
            ))}
        </div>
    )
}

/** Plain look with less going on. Same content, same order.
 *  A short hint says what it does: on hover, keyboard focus, and after a tap (phones don't hover). */
function CalmSwitch() {
    const { t } = useLang()
    const { calm, toggle } = useCalm()
    const [open, setOpen] = useState(false)
    const wrap = useRef<HTMLDivElement>(null)

    // tap or click anywhere else closes it
    useEffect(() => {
        if (!open) return
        const close = (e: PointerEvent) => {
            if (!wrap.current?.contains(e.target as Node)) setOpen(false)
        }
        document.addEventListener("pointerdown", close)
        return () => document.removeEventListener("pointerdown", close)
    }, [open])

    return (
        <div
            ref={wrap}
            className="calm-wrap"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
            onFocus={() => setOpen(true)}
            onBlur={(e) => {
                if (!wrap.current?.contains(e.relatedTarget as Node)) setOpen(false)
            }}
            onKeyDown={(e) => {
                if (e.key === "Escape") setOpen(false)
            }}
        >
            <button
                type="button"
                className="calm-switch"
                aria-pressed={calm}
                aria-describedby="calm-hint-text"
                onClick={() => {
                    toggle()
                    setOpen(true)
                }}
            >
                <span className="calm-box" aria-hidden="true" />
                {t("calmMode")}
            </button>
            <div className="calm-hint" hidden={!open}>
                <p id="calm-hint-text">{t("calmHint")}</p>
                <a href="#/work/different-minds" onClick={() => setOpen(false)}>
                    {t("calmWhy")}
                </a>
            </div>
        </div>
    )
}

/** Light paper or dark page. Same look otherwise. */
function DarkSwitch() {
    const { t } = useLang()
    const { dark, toggle } = useDark()
    return (
        <button type="button" className="calm-switch dark-switch" aria-pressed={dark} onClick={toggle}>
            <span className="calm-box" aria-hidden="true" />
            {/* on very small phones only the moon shows; the word stays for screen readers */}
            <span className="switch-text">{t("darkMode")}</span>
            <span className="switch-icon" aria-hidden="true">
                ☾
            </span>
        </button>
    )
}

function App() {
    const { t } = useLang()
    const route = useRoute()
    const year = new Date().getFullYear()
    const projectId = route.name === "project" ? route.id : null
    const topbar = useRef<HTMLElement>(null)

    // the running header on project pages sticks right below the top bar
    useEffect(() => {
        const el = topbar.current
        if (!el) return
        const set = () => document.documentElement.style.setProperty("--topbar-h", `${el.offsetHeight}px`)
        const watch = new ResizeObserver(set)
        watch.observe(el)
        set()
        return () => watch.disconnect()
    }, [])

    // New project page: start at the top.
    useEffect(() => {
        if (projectId) window.scrollTo(0, 0)
    }, [projectId])

    return (
        <>
            {/* Focuses the content without changing the URL (the URL is used for routing). */}
            <a
                className="skip-link"
                href="#main"
                onClick={(e) => {
                    e.preventDefault()
                    document.getElementById("main")?.focus()
                }}
            >
                {t("skip")}
            </a>

            <header ref={topbar} className="topbar band-olive">
                <div className="container topbar-inner">
                    <a className="brand" href="#/" aria-label={t("homeLink")}>
                        <img
                            className="mascot"
                            src="/head-icon.webp"
                            alt=""
                            width="102"
                            height="102"
                        />
                    </a>
                    <div className="topbar-right">
                        <nav aria-label={t("navLabel")}>
                            <a href="#work" aria-current={projectId ? "true" : undefined}>{t("navContents")}</a>
                            <a href="#/about" aria-current={route.name === "about" ? "page" : undefined}>{t("navAbout")}</a>
                        </nav>
                        <div className="topbar-tools">
                            <CalmSwitch />
                            <DarkSwitch />
                            <LangSwitch />
                        </div>
                    </div>
                </div>
            </header>

            {route.name === "project" ? (
                <ProjectPage id={route.id} />
            ) : route.name === "about" ? (
                <About />
            ) : (
                <Home anchor={route.anchor} />
            )}

            {/* a quiet last line like on a printed page: no "say hi" band, the contact details are just here */}
            <footer className="container footer" id="contact">
                <span>© {year} Tristan Evans</span>
                <span className="footer-contact">
                    <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                    <a href="https://github.com/InsightfulGuy" target="_blank" rel="noreferrer">
                        GitHub ↗
                    </a>
                </span>
            </footer>
        </>
    )
}

export default App
