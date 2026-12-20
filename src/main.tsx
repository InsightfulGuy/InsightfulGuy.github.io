import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
import { LangProvider } from "./i18n"
import "./index.css"
import "./scrapbook.css" // analogue scrapbook look (theme.css has the older comic look)

ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <LangProvider>
            <App />
        </LangProvider>
    </React.StrictMode>,
)
