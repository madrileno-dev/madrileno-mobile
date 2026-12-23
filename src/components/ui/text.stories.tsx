import preview from '../../../.storybook/preview'
import { Text } from '@/components/ui/text'

/** All text. Pick a variant instead of setting size and weight. */
const meta = preview.meta({ component: Text, args: { children: 'Your orders' } })

export const Default = meta.story()
export const H1 = meta.story({ args: { variant: 'h1' } })
export const H2 = meta.story({ args: { variant: 'h2' } })
export const H3 = meta.story({ args: { variant: 'h3' } })
export const H4 = meta.story({ args: { variant: 'h4' } })
export const Paragraph = meta.story({
  args: { variant: 'p', children: 'Orders from the last twelve months.' },
})
export const Large = meta.story({ args: { variant: 'large' } })
export const Small = meta.story({ args: { variant: 'small' } })
export const Muted = meta.story({ args: { variant: 'muted' } })
