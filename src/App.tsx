import { useEffect, useRef } from "react"
import Home from "./Home"
import About from "./About"
import ProjectPage from "./ProjectPage"
import { useCalm } from "./calm"
import { useDark } from "./dark"
import { LANGS, useLang } from "./i18n"
import { useRoute } from "./router"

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

/** Plain look with less going on. Same content, same order. */
function CalmSwitch() {
    const { t } = useLang()
    const { calm, toggle } = useCalm()
    return (
        <button type="button" className="calm-switch" aria-pressed={calm} onClick={toggle}>
            <span className="calm-box" aria-hidden="true" />
            {t("calmMode")}
        </button>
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
                            src="/head-icon.png"
                            alt=""
                            width="102"
                            height="102"
                        />
                    </a>
                    <div className="topbar-right">
                        <nav aria-label={t("navLabel")}>
                            <a href="#work" aria-current={projectId ? "true" : undefined}>{t("navContents")}</a>
                            <a href="#/about" aria-current={route.name === "about" ? "page" : undefined}>{t("navAbout")}</a>
                            <a href="#contact">{t("navContact")}</a>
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

            <footer className="container footer band band-ink">
                <span>© {year} Tristan Evans</span>
                <span>{t("builtWith")}</span>
            </footer>
        </>
    )
}

export default App
