import { fireEvent, screen } from '@testing-library/react-native'
import { ErrorState } from '@/components/ErrorState'
import { renderWithProviders } from '../renderApp'

describe('ErrorState', () => {
  it('shows its message as a live region and retries on request', async () => {
    const onRetry = jest.fn()
    await renderWithProviders(<ErrorState message="Couldn’t load it." onRetry={onRetry} />)
    expect(screen.getByRole('alert')).toHaveTextContent('Couldn’t load it.')
    expect(screen.getByRole('alert')).toHaveProp('accessibilityLiveRegion', 'polite')
    await fireEvent.press(screen.getByText('Try again'))
    expect(onRetry).toHaveBeenCalledTimes(1)
  })

  it('offers no retry without a handler', async () => {
    await renderWithProviders(<ErrorState message="Couldn’t load it." />)
    expect(screen.queryByText('Try again')).toBeNull()
  })
})
