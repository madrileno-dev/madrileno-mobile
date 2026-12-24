import { render, screen } from '@testing-library/react-native'
import { StaleBanner } from '@/components/StaleBanner'

it('announces that the data may be out of date', async () => {
  await render(<StaleBanner message="This may be out of date." />)
  expect(screen.getByRole('alert')).toHaveTextContent('This may be out of date.')
})
