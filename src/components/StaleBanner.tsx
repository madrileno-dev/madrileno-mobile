/** A failed refresh while older data stays on screen. With no data use ErrorState. */
import { View } from 'react-native'
import { Text } from '@/components/ui/text'

export function StaleBanner({ message }: { message: string }) {
  return (
    <View className="bg-muted px-4 py-2" testID="stale-banner">
      <Text accessibilityRole="alert" accessibilityLiveRegion="polite" className="text-sm">
        {message}
      </Text>
    </View>
  )
}
