import { Button, Icon } from 'laravel-nova-ui/vue'
import { Button as EarlierButton } from 'laravel-nova-ui'

// `laravel-nova-ui` is the earlier name of the same components.
export const button: typeof Button = EarlierButton

export const components = { Button, Icon }

// @ts-expect-error
export { Missing } from 'laravel-nova-ui/vue'
