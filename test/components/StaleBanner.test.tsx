import { fireEvent, screen } from '@testing-library/react-native'
import { StaleBanner } from '@/components/StaleBanner'
import { renderWithProviders } from '../renderApp'

const message = 'This may be out of date.'

describe('StaleBanner', () => {
  it('shows its message as a live region', async () => {
    await renderWithProviders(<StaleBanner message={message} />)
    expect(screen.getByRole('alert')).toHaveTextContent(message)
    expect(screen.getByRole('alert')).toHaveProp('accessibilityLiveRegion', 'polite')
    expect(screen.queryByText('Try again')).toBeNull()
  })

  it('retries on request', async () => {
    const onRetry = jest.fn()
    await renderWithProviders(<StaleBanner message={message} onRetry={onRetry} />)
    await fireEvent.press(screen.getByText('Try again'))
    expect(onRetry).toHaveBeenCalledTimes(1)
  })

  it('ignores presses while a retry is running', async () => {
    const onRetry = jest.fn()
    await renderWithProviders(<StaleBanner message={message} onRetry={onRetry} retrying />)
    await fireEvent.press(screen.getByText('Try again'))
    expect(onRetry).not.toHaveBeenCalled()
  })
})
