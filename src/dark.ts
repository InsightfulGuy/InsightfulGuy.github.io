import { useEffect, useState } from "react"

/*
 * Dark version: the class "dark" on <html>. Colours are in editorial.css.
 * A choice made with the button is remembered. Without one, the device setting decides.
 */
const STORAGE_KEY = "dark"
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)")

function savedChoice(): boolean | null {
    try {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (saved === "on") return true
        if (saved === "off") return false
    } catch {
        // storage unavailable
    }
    return null
}

const apply = (dark: boolean) => {
    document.documentElement.classList.toggle("dark", dark)
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#251c24" : "#f1ede4" /* ink / paper from theme.css */)
}

// right away, so the page never flashes the other colours first
apply(savedChoice() ?? prefersDark.matches)

export function useDark() {
    const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"))

    useEffect(() => {
        apply(dark)
    }, [dark])

    useEffect(() => {
        const onChange = () => setDark(savedChoice() ?? prefersDark.matches)
        prefersDark.addEventListener("change", onChange)
        return () => prefersDark.removeEventListener("change", onChange)
    }, [])

    const toggle = () => {
        setDark(!dark)
        try {
            localStorage.setItem(STORAGE_KEY, dark ? "off" : "on")
        } catch {
            // storage unavailable: works until the page is reloaded
        }
    }

    return { dark, toggle }
}
