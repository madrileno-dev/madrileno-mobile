import preview from '../../../.storybook/preview'
import { Badge } from '@/components/ui/badge'
import { Text } from '@/components/ui/text'

/** A short status or category. Not pressable; use Button for actions. */
const meta = preview.meta({
  component: Badge,
  args: { children: <Text>Active</Text>, className: 'self-start' },
})

export const Default = meta.story()
export const Secondary = meta.story({ args: { variant: 'secondary' } })
export const Destructive = meta.story({
  args: { variant: 'destructive', children: <Text>Failed</Text> },
})
export const Outline = meta.story({ args: { variant: 'outline' } })
