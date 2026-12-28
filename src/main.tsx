import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
import { LangProvider } from "./i18n"
import "./index.css"
import "./scrapbook.css" // base layout (the paper textures are gone)
import "./dark" // sets the dark class before the first paint
import "./editorial.css" // page-by-page layout, light paper + dark version
import "./frame.css" // calm frame: one grotesk, handwriting only for accents
import "./calm.css" // only does something in calm mode
import "./theme.css" // every colour of the site
import "./print.css" // clean PDF when you print a page

// printing: open folded text and load every picture first
window.addEventListener("beforeprint", () => {
    document.querySelectorAll("details").forEach((d) => (d.open = true))
    document.querySelectorAll("img").forEach((img) => (img.loading = "eager"))
})

ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <LangProvider>
            <App />
        </LangProvider>
    </React.StrictMode>,
)
