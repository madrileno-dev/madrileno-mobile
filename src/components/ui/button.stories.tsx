import { Plus } from 'lucide-react-native'
import preview from '../../../.storybook/preview'
import { Button } from '@/components/ui/button'
import { Icon } from '@/components/ui/icon'
import { Text } from '@/components/ui/text'

/** Starts an action. Its label goes in Text. To open another screen use a router Link. */
const meta = preview.meta({ component: Button, args: { children: <Text>Save</Text> } })

export const Default = meta.story()
export const Outline = meta.story({ args: { variant: 'outline' } })
export const Secondary = meta.story({ args: { variant: 'secondary' } })
export const Ghost = meta.story({ args: { variant: 'ghost' } })
export const Destructive = meta.story({
  args: { variant: 'destructive', children: <Text>Delete</Text> },
})
export const Link = meta.story({ args: { variant: 'link' } })
export const IconOnly = meta.story({
  args: {
    size: 'icon',
    accessibilityLabel: 'Add',
    children: <Icon as={Plus} className="text-primary-foreground" size={16} />,
  },
})
export const Disabled = meta.story({ args: { disabled: true } })
