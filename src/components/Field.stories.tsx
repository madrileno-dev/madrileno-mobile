import preview from '../../.storybook/preview'
import { Field, FieldError, FieldInput, FieldLabel } from '@/components/Field'

/** Label, control and error of one form input. Every input in a form goes in a Field. */
const meta = preview.meta({
  component: Field,
  args: {
    children: (
      <>
        <FieldLabel>Email</FieldLabel>
        <FieldInput accessibilityLabel="Email" keyboardType="email-address" />
        <FieldError />
      </>
    ),
  },
})

export const Default = meta.story()
export const Invalid = meta.story({ args: { error: 'Enter a valid email address.' } })
