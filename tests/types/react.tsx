import { __ } from 'laravel-nova/react'
import { Badge, Button, Checkbox, Icon, Loader, buttonClass, type ButtonProps } from 'laravel-nova-ui/react'

const variant: ButtonProps['variant'] = 'outline'

export const Component = () => (
  <div className={buttonClass({ variant })}>
    <Button dusk="refresh-button" leadingIcon="arrow-path" variant={variant} onClick={event => event.preventDefault()}>
      {__('Installed by :name', { name: 'Taylor' })}
    </Button>
    <Checkbox label={__('Close')} checked onChange={(checked: boolean) => checked} />
    <Badge variant="success" onRemove={() => {}}>1</Badge>
    <Icon name="arrow-path" type="mini" />
    <Loader width={30} />
  </div>
)

// @ts-expect-error
export const unknownVariant = <Button variant="unknown" />

// @ts-expect-error
export const unknownBadge = <Badge variant="unknown" />

// @ts-expect-error
export { useLocalization } from 'laravel-nova/react'
