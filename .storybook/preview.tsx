import '../global.css'
import './preview.css'
import { PortalHost } from '@rn-primitives/portal'
import { definePreview, type Decorator } from '@storybook/react-native-web-vite'
import { colorScheme } from 'nativewind'
import { useEffect, type ReactNode } from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { LocaleProvider } from '../src/i18n/LocaleProvider'

function Theme({ theme, children }: { theme: 'light' | 'dark'; children: ReactNode }) {
  useEffect(() => {
    colorScheme.set(theme)
  }, [theme])
  return children
}

const withTheme: Decorator = (Story, { globals }) => (
  <Theme theme={globals.theme === 'dark' ? 'dark' : 'light'}>
    <Story />
  </Theme>
)

const withProviders: Decorator = (Story) => (
  <LocaleProvider>
    <SafeAreaProvider>
      <Story />
      <PortalHost />
    </SafeAreaProvider>
  </LocaleProvider>
)

export default definePreview({
  addons: [],
  decorators: [withTheme, withProviders],
  globalTypes: {
    theme: {
      description: 'Theme',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: ['light', 'dark'],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
})
