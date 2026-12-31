import type { Plugin } from 'vite'

export * from '../types/index.js'

interface NovaPluginSharedOptions {
  /** Output directory, defaults to `dist`. With both `vue` and `react`, each has its own directory in it. */
  outDir?: string
  /** Additional `module => window global` mappings. */
  globals?: Record<string, string>
}

/** A component for one theme. */
export interface NovaPluginInputOptions extends NovaPluginSharedOptions {
  /** Entrypoint(s), relative to the project root. */
  input: string | string[]
  /** The Nova theme the component is for, defaults to `vue`. */
  theme?: 'vue' | 'react'
  vue?: never
  react?: never
}

/** A component with an entrypoint for each theme it supports. */
export interface NovaPluginThemeOptions extends NovaPluginSharedOptions {
  /** Entrypoint(s) for the Vue theme, relative to the project root. */
  vue?: string | string[]
  /** Entrypoint(s) for the React theme, relative to the project root. */
  react?: string | string[]
  input?: never
  theme?: never
}

export type NovaPluginOptions = NovaPluginInputOptions | NovaPluginThemeOptions

/**
 * Vite plugin for building Laravel Nova components.
 */
export default function nova(options: NovaPluginOptions | string): Plugin[]
