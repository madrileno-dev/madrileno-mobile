import { fireEvent, screen, waitFor } from '@testing-library/react-native'
import { http, HttpResponse } from 'msw'
import { PAGE_SIZE } from '@/features/auctions/queries'
import { AuctionListScreen } from '@/features/auctions/screens/AuctionListScreen'
import { server } from '../../mswServer'
import { renderWithProviders } from '../../renderApp'
import { mockRouter } from '../../setup'
import { AUCTION_ID, BASE, auctionFixture, auctionsPageFixture, hold, listHandler } from './mocks'

describe('AuctionListScreen', () => {
  it('renders auctions with price and status', async () => {
    server.use(listHandler)
    await renderWithProviders(<AuctionListScreen />)
    expect(screen.getByTestId('list-skeleton')).toBeTruthy()
    expect(await screen.findByText('Château Margaux 2015')).toBeTruthy()
    expect(screen.queryByTestId('list-skeleton')).toBeNull()
    expect(screen.getByText('€150.00')).toBeTruthy()
    expect(screen.getByText('Open')).toBeTruthy()
  })

  it('navigates to the detail on tap', async () => {
    server.use(listHandler)
    await renderWithProviders(<AuctionListScreen />)
    await fireEvent.press(await screen.findByTestId(`auction-${AUCTION_ID}`))
    expect(mockRouter.push).toHaveBeenCalledWith(`/auctions/${AUCTION_ID}`)
  })

  it('fetches the next page when the end of the list is reached', async () => {
    const items = Array.from({ length: PAGE_SIZE + 1 }, (_, i) => ({
      ...auctionFixture,
      id: `${AUCTION_ID.slice(0, -2)}${i.toString(16).padStart(2, '0')}`,
      wineName: `Wine ${String(i)}`,
    }))
    const requestedOffsets: number[] = []
    server.use(
      http.get(`${BASE}/v1/auctions`, ({ request }) => {
        const offset = Number(new URL(request.url).searchParams.get('offset') ?? '0')
        requestedOffsets.push(offset)
        return HttpResponse.json({
          items: items.slice(offset, offset + PAGE_SIZE),
          limit: PAGE_SIZE,
          offset,
          total: items.length,
        })
      }),
    )
    await renderWithProviders(<AuctionListScreen />)
    expect(await screen.findByText('Wine 0 2015')).toBeTruthy()
    expect(requestedOffsets).toEqual([0])
    // Virtualised lists render a window, so assert on the request, not on item 21.
    await fireEvent(screen.getByTestId('auction-list'), 'onEndReached')
    await waitFor(() => expect(requestedOffsets).toEqual([0, PAGE_SIZE]))
  })

  it('requests a failed next page again only on request', async () => {
    let up = false
    let nextPageRequests = 0
    server.use(
      http.get(`${BASE}/v1/auctions`, ({ request }) => {
        const offset = Number(new URL(request.url).searchParams.get('offset') ?? '0')
        if (offset > 0) nextPageRequests += 1
        return offset === 0 || up
          ? HttpResponse.json({
              items: [{ ...auctionFixture, id: `${AUCTION_ID.slice(0, -1)}${String(offset + 1)}` }],
              limit: PAGE_SIZE,
              offset,
              total: 2,
            })
          : new HttpResponse(null, { status: 503 })
      }),
    )
    await renderWithProviders(<AuctionListScreen />)
    await screen.findByText('Château Margaux 2015')
    await fireEvent(screen.getByTestId('auction-list'), 'onEndReached')
    expect(await screen.findByTestId('stale-banner')).toBeTruthy()
    await fireEvent(screen.getByTestId('auction-list'), 'onEndReached')
    await waitFor(() => expect(screen.getByRole('button', { name: 'Try again' })).toBeEnabled())
    expect(nextPageRequests).toBe(1)

    up = true
    await fireEvent.press(screen.getByText('Try again'))
    await waitFor(() => expect(screen.queryByTestId('stale-banner')).toBeNull())
    await fireEvent(screen.getByTestId('auction-list'), 'onEndReached')
    await waitFor(() => expect(nextPageRequests).toBe(2))
  })

  it('lets a running refresh finish when the end of the list is reached', async () => {
    const { held, release } = hold()
    let refreshing = false
    server.use(
      http.get(`${BASE}/v1/auctions`, async ({ request }) => {
        const offset = Number(new URL(request.url).searchParams.get('offset') ?? '0')
        if (refreshing && offset === 0) await held
        return HttpResponse.json({
          items: [
            {
              ...auctionFixture,
              id: `${AUCTION_ID.slice(0, -1)}${String(offset + 1)}`,
              currentPrice: refreshing ? 200 : 150,
            },
          ],
          limit: PAGE_SIZE,
          offset,
          total: 2,
        })
      }),
    )
    await renderWithProviders(<AuctionListScreen />)
    expect(await screen.findByText('€150.00')).toBeTruthy()

    refreshing = true
    await fireEvent(screen.getByTestId('auction-list'), 'onRefresh')
    await fireEvent(screen.getByTestId('auction-list'), 'onEndReached')
    release()
    expect(await screen.findByText('€200.00')).toBeTruthy()
    expect(screen.queryByText('€150.00')).toBeNull()
  })

  it('shows the empty state', async () => {
    server.use(
      http.get(`${BASE}/v1/auctions`, () =>
        HttpResponse.json({ ...auctionsPageFixture, items: [], total: 0 }),
      ),
    )
    await renderWithProviders(<AuctionListScreen />)
    expect(await screen.findByTestId('empty-state')).toBeTruthy()
  })

  it('shows the error state with retry when the API fails', async () => {
    server.use(http.get(`${BASE}/v1/auctions`, () => HttpResponse.error()))
    await renderWithProviders(<AuctionListScreen />)
    expect(await screen.findByTestId('error-state')).toBeTruthy()
    expect(screen.getByText('Try again')).toBeTruthy()
  })

  it('keeps the cached list when a refetch fails, and refreshes it on request', async () => {
    server.use(listHandler)
    await renderWithProviders(<AuctionListScreen />)
    expect(await screen.findByText('Château Margaux 2015')).toBeTruthy()

    server.use(http.get(`${BASE}/v1/auctions`, () => HttpResponse.error()))
    await fireEvent(screen.getByTestId('auction-list'), 'onRefresh')

    expect(await screen.findByTestId('stale-banner')).toBeTruthy()
    expect(screen.getByText('Château Margaux 2015')).toBeTruthy()

    const { held, release } = hold()
    server.use(
      http.get(`${BASE}/v1/auctions`, async () => {
        await held
        return HttpResponse.json(auctionsPageFixture)
      }),
    )
    await fireEvent.press(screen.getByText('Try again'))
    await waitFor(() => expect(screen.getByRole('button', { name: 'Try again' })).toBeDisabled())
    release()
    await waitFor(() => expect(screen.queryByTestId('stale-banner')).toBeNull())
  })
})
