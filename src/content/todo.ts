/*
 * TODO mechanism: any text that starts with "TODO" is a note to myself.
 * It shows up in `npm run dev` and is hidden on the live site.
 */
export const isTodo = (text: string) => text.trimStart().startsWith("TODO")

/** Is this text ready to be shown here? */
export const isVisible = (text: string) => text.trim() !== "" && (import.meta.env.DEV || !isTodo(text))
