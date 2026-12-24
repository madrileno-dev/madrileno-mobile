/** A failed refresh while older data stays on screen. With no data use ErrorState. */
import { View } from 'react-native'
import { useTranslations } from 'use-intl'
import { Button } from '@/components/ui/button'
import { Text } from '@/components/ui/text'

interface StaleBannerProps {
  message: string
  onRetry?: (() => void) | undefined
  retrying?: boolean
}

export function StaleBanner({ message, onRetry, retrying = false }: StaleBannerProps) {
  const t = useTranslations('error')
  return (
    <View className="flex-row items-center gap-3 bg-muted px-4 py-2" testID="stale-banner">
      <Text accessibilityRole="alert" accessibilityLiveRegion="polite" className="flex-1 text-sm">
        {message}
      </Text>
      {onRetry !== undefined && (
        <Button variant="outline" size="sm" onPress={onRetry} disabled={retrying}>
          <Text>{t('retry')}</Text>
        </Button>
      )}
    </View>
  )
}
