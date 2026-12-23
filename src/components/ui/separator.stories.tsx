import { View } from 'react-native'
import preview from '../../../.storybook/preview'
import { Separator } from '@/components/ui/separator'
import { Text } from '@/components/ui/text'

/** A line between groups of content. For space alone use gap classes. */
const meta = preview.meta({ component: Separator })

export const Horizontal = meta.story({
  render: (args) => (
    <View className="gap-3">
      <Text>Items</Text>
      <Separator {...args} />
      <Text>Total</Text>
    </View>
  ),
})
export const Vertical = meta.story({
  args: { orientation: 'vertical' },
  render: (args) => (
    <View className="h-6 flex-row gap-3">
      <Text>Items</Text>
      <Separator {...args} />
      <Text>Total</Text>
    </View>
  ),
})
