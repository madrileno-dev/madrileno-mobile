import preview from '../../.storybook/preview'
import { Field, FieldInput, FieldLabel } from '@/components/Field'
import { Screen } from '@/components/Screen'
import { Text } from '@/components/ui/text'

/** The body of every screen except a FlashList. scroll: long content. form: has inputs. */
const meta = preview.meta({
  component: Screen,
  args: { children: <Text>Orders</Text> },
  parameters: { layout: 'fullscreen' },
})

export const Default = meta.story()
export const Scroll = meta.story({
  args: {
    scroll: true,
    children: Array.from({ length: 30 }, (_, i) => <Text key={i}>Order {i + 1}</Text>),
  },
})
export const Form = meta.story({
  args: {
    scroll: true,
    form: true,
    children: (
      <Field>
        <FieldLabel>Name</FieldLabel>
        <FieldInput accessibilityLabel="Name" />
      </Field>
    ),
  },
})
