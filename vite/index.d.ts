import type { Plugin } from 'vite'

export * from '../types/index.js'

export interface NovaPluginOptions {
  /** Entrypoint(s), relative to the project root. */
  input: string | string[]
  /** The Nova theme the component is for, defaults to `vue`. */
  theme?: 'vue' | 'react'
  /** Output directory, defaults to `dist`. */
  outDir?: string
  /** Additional `module => window global` mappings. */
  globals?: Record<string, string>
}

/**
 * Vite plugin for building Laravel Nova components.
 */
export default function nova(options: NovaPluginOptions | string): Plugin[]
