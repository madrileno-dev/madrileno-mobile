import preview from '../../../.storybook/preview'
import { Label } from '@/components/ui/label'

/** The text of a control outside a form. In a form use FieldLabel. */
const meta = preview.meta({ component: Label, args: { children: 'Email' } })

export const Default = meta.story()
