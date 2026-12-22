import { useEffect, useState } from "react"

/*
 * Calm mode: the class "calm" on <html>. All the styles are in calm.css.
 * A choice made with the button is remembered. Without one, the device setting
 * "reduce motion" decides.
 */
const STORAGE_KEY = "calm"
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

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

export const isCalm = () => document.documentElement.classList.contains("calm")

const apply = (calm: boolean) => document.documentElement.classList.toggle("calm", calm)

// right away, so the page never shows the other look first
apply(savedChoice() ?? reducedMotion.matches)

/** Just reads calm mode, and updates when it's switched. For components that don't own the switch. */
export function useIsCalm() {
    const [calm, setCalm] = useState(isCalm)
    useEffect(() => {
        const watch = new MutationObserver(() => setCalm(isCalm()))
        watch.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
        return () => watch.disconnect()
    }, [])
    return calm
}

export function useCalm() {
    const [calm, setCalm] = useState(isCalm)

    useEffect(() => {
        apply(calm)
    }, [calm])

    useEffect(() => {
        const onChange = () => setCalm(savedChoice() ?? reducedMotion.matches)
        reducedMotion.addEventListener("change", onChange)
        return () => reducedMotion.removeEventListener("change", onChange)
    }, [])

    const toggle = () => {
        setCalm(!calm)
        try {
            localStorage.setItem(STORAGE_KEY, calm ? "off" : "on")
        } catch {
            // storage unavailable: works until the page is reloaded
        }
    }

    return { calm, toggle }
}
