import { useRef } from "react"
import type { Image } from "./content/types"
import { useLang } from "./i18n"

/** An image that opens bigger when you click it. Esc, the button or a click beside it closes it again. */
export default function Zoom({ image }: { image: Image }) {
    const { t, tx } = useLang()
    const dialog = useRef<HTMLDialogElement>(null)
    const alt = tx(image.alt)
    const close = () => dialog.current?.close()

    return (
        <>
            <button
                type="button"
                className="zoom"
                aria-label={`${t("openImage")}: ${alt}`}
                onClick={() => dialog.current?.showModal()}
            >
                <img src={image.src} alt={alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
            </button>
            <dialog ref={dialog} className="lightbox" aria-label={alt} onClick={(e) => !(e.target as Element).closest("button, img") && close()}>
                <div className="lightbox-inner">
                    <img src={image.full ?? image.src} alt={alt} width={image.width} height={image.height} loading="lazy" />
                    <div className="lightbox-bar">
                        <div className="lightbox-controls">
                            <button type="button" onClick={close} aria-label={t("close")} autoFocus>
                                ✕
                            </button>
                        </div>
                    </div>
                </div>
            </dialog>
        </>
    )
}
