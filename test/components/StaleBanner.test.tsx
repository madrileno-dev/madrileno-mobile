import { render, screen } from '@testing-library/react-native'
import { StaleBanner } from '@/components/StaleBanner'

it('shows its message as a live region', async () => {
  await render(<StaleBanner message="This may be out of date." />)
  expect(screen.getByRole('alert')).toHaveTextContent('This may be out of date.')
  expect(screen.getByRole('alert')).toHaveProp('accessibilityLiveRegion', 'polite')
})
