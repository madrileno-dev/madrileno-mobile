import preview from '../../.storybook/preview'
import { BrandTitle } from '@/components/BrandTitle'

/** The logo and app name. Already in the main header. */
const meta = preview.meta({ component: BrandTitle })

export const Default = meta.story()
