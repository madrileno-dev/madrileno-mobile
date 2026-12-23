import preview from '../../.storybook/preview'
import { EmptyState } from '@/components/EmptyState'

/**
 * A list or screen that loaded and has nothing to show. When loading failed use
 * ErrorState.
 */
const meta = preview.meta({ component: EmptyState, args: { title: 'No orders yet' } })

export const TitleOnly = meta.story()
export const WithBody = meta.story({ args: { body: 'Orders you place show up here.' } })
