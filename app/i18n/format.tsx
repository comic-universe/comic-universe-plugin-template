import { Fragment, type ReactNode } from 'react'

/** Fills {name} placeholders with text. */
export function format(text: string, values: Record<string, string>) {
  return text.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match)
}

/** Fills {name} placeholders with elements, such as a link inside a sentence. */
export function formatRich(text: string, values: Record<string, ReactNode>): ReactNode {
  return text.split(/(\{\w+\})/).map((part, index) => {
    const key = /^\{(\w+)\}$/.exec(part)?.[1]
    return <Fragment key={index}>{key && key in values ? values[key] : part}</Fragment>
  })
}
