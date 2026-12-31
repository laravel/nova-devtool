/**
 * The types of the global `Nova` object, for components compiled with either bundler.
 *
 * An ambient module can't import from a relative path, but it can refer to the type.
 */
declare module 'laravel-nova/types' {
  export type AppConfig = import('../../index').AppConfig
  export type Form = import('../../index').Form
  export type HttpResponse = import('../../index').HttpResponse
  export type Nova = import('../../index').Nova
  export type PaletteCommand = import('../../index').PaletteCommand
  export type PaletteContext = import('../../index').PaletteContext

  export const Errors: typeof import('../../index').Errors
  export type Errors = import('../../index').Errors
}
