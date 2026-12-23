import { fn } from 'storybook/test'
import preview from '../../.storybook/preview'
import { ErrorState } from '@/components/ErrorState'

/** Data that could not be loaded and nothing to show instead. */
const meta = preview.meta({
  component: ErrorState,
  args: { message: "Couldn't load your orders." },
})

export const Default = meta.story()
export const WithRetry = meta.story({ args: { onRetry: fn() } })
