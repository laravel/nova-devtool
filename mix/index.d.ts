import type { AppConfig, Form, Errors, Nova } from '../types/index.js'

/**
 * Laravel Mix extension for building Laravel Nova components.
 */
declare class NovaExtension {
  name(): string
  register(name: string): void
  webpackRules(): object
  webpackConfig(webpackConfig: object): void
}

declare namespace NovaExtension {
  export type { AppConfig, Form, Errors, Nova }
}

export = NovaExtension
