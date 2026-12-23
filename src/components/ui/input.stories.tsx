import preview from '../../../.storybook/preview'
import { Input } from '@/components/ui/input'

/** A text control. In a form use FieldInput, which announces the error. */
const meta = preview.meta({
  component: Input,
  args: { accessibilityLabel: 'Search', placeholder: 'Search orders' },
})

export const Default = meta.story()
export const Disabled = meta.story({ args: { editable: false } })
