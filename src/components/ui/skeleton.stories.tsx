import preview from '../../../.storybook/preview'
import { Skeleton } from '@/components/ui/skeleton'

/** Content that is loading for the first time, in the shape it will have. */
const meta = preview.meta({ component: Skeleton })

export const Line = meta.story({ args: { className: 'h-4 w-48' } })
export const Block = meta.story({ args: { className: 'h-24 w-full rounded-xl' } })
