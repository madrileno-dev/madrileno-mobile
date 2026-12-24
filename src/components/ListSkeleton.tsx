/** A list of cards loading for the first time, in a Screen. For other shapes use Skeleton. */
import { View } from 'react-native'
import { Skeleton } from '@/components/ui/skeleton'

export function ListSkeleton() {
  return (
    <View className="gap-4" testID="list-skeleton">
      {[0, 1, 2, 3].map((i) => (
        <Skeleton key={i} className="h-28 w-full rounded-lg" />
      ))}
    </View>
  )
}
