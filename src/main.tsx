import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
import { LangProvider } from "./i18n"
import "./index.css"
import "./scrapbook.css" // analogue scrapbook look (theme.css has the older comic look)
import "./dark" // sets the dark class before the first paint
import "./editorial.css" // page-by-page layout, light paper + dark version
import "./calm.css" // only does something in calm mode

ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <LangProvider>
            <App />
        </LangProvider>
    </React.StrictMode>,
)
