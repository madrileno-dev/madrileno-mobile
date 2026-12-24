import { FlashList } from '@shopify/flash-list'
import { View } from 'react-native'
import { useTranslations } from 'use-intl'
import { EmptyState } from '@/components/EmptyState'
import { ErrorState } from '@/components/ErrorState'
import { ListSkeleton } from '@/components/ListSkeleton'
import { Screen } from '@/components/Screen'
import { StaleBanner } from '@/components/StaleBanner'
import { Skeleton } from '@/components/ui/skeleton'
import { useAuctionsInfinite } from '@/features/auctions/queries'
import { AuctionCard } from './AuctionCard'

export function AuctionListScreen() {
  const t = useTranslations('auction')
  const {
    data,
    isPending,
    isError,
    isFetching,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useAuctionsInfinite()

  if (isPending) {
    return (
      <Screen>
        <ListSkeleton />
      </Screen>
    )
  }
  if (data === undefined) {
    return (
      <Screen>
        <ErrorState message={t('errorList')} onRetry={() => void refetch()} />
      </Screen>
    )
  }

  const items = data.pages.flatMap((page) => page.items)
  return (
    <View className="flex-1 bg-background">
      {isError && (
        <StaleBanner
          message={t('staleBanner')}
          onRetry={() => void refetch()}
          retrying={isFetching}
        />
      )}
      <FlashList
        testID="auction-list"
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <AuctionCard auction={item} />}
        ItemSeparatorComponent={() => <View className="h-4" />}
        contentContainerStyle={{ padding: 16 }}
        contentInsetAdjustmentBehavior="automatic"
        refreshing={isFetching && !isFetchingNextPage}
        onRefresh={() => void refetch()}
        onEndReached={() => {
          if (hasNextPage && !isFetchingNextPage && !isError) void fetchNextPage()
        }}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          isFetchingNextPage ? <Skeleton className="mt-4 h-28 w-full rounded-lg" /> : null
        }
        ListEmptyComponent={<EmptyState title={t('empty')} body={t('emptyBody')} />}
      />
    </View>
  )
}
