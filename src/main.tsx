import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
import { LangProvider } from "./i18n"
import "./index.css"
import "./theme.css" // comic + retro game look; remove this line for the plain base styles

ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <LangProvider>
            <App />
        </LangProvider>
    </React.StrictMode>,
)
