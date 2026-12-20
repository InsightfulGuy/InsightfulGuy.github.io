import type { Signal } from "./content/types"
import { useLang } from "./i18n"

const ICONS: Record<Signal, string> = {
    people: "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6M2 20c0-4 2.5-6 6-6s6 2 6 6M16 11a2.5 2.5 0 1 0 0-5M16.5 14c3.5 0 5.5 2 5.5 5.5",
    physical: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9",
    screen: "M3 5h18v12H3zM9 21h6M12 17v4",
    sound: "M9 18a3 2.5 0 1 1-6 0 3 2.5 0 0 1 6 0zM21 16a3 2.5 0 1 1-6 0 3 2.5 0 0 1 6 0zM9 18V6l12-2v12",
}

/** What a project is made of: people, physical, screen, sound. Icon plus word. */
export default function Signals({ signals }: { signals?: Signal[] }) {
    const { t } = useLang()
    if (!signals?.length) return null
    return (
        <ul className="signals" aria-label={t("signalsLabel")}>
            {signals.map((s) => (
                <li key={s}>
                    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
                        <path d={ICONS[s]} />
                    </svg>
                    {t(`signal_${s}`)}
                </li>
            ))}
        </ul>
    )
}
