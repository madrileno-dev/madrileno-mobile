import { Package } from 'lucide-react-native'
import preview from '../../../.storybook/preview'
import { Icon } from '@/components/ui/icon'

/**
 * An icon from lucide-react-native, coloured by the theme. An icon that acts goes
 * in a Button of size icon.
 */
const meta = preview.meta({ component: Icon, args: { as: Package } })

export const Default = meta.story()
export const Large = meta.story({ args: { size: 32 } })
