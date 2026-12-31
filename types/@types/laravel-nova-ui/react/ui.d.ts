import 'react'

declare module 'react' {
  interface HTMLAttributes<T> {
    /** The selector that Laravel Dusk and Nova's browser tests find an element by. */
    dusk?: string
  }
}
