/// <reference types="vite/client" />

declare module '*.mdx' {
  import type { ComponentType } from 'react'
  import type { SlideMeta } from './deck/SlideDeck'
  export const slides: SlideMeta[]
  const MDXComponent: ComponentType<Record<string, unknown>>
  export default MDXComponent
}
