declare module 'laravel-nova/react' {
  /** Translate the text, with the values of its `:name` placeholders. */
  export function __(key: string, replace?: { [key: string]: string | number }): string;
}
