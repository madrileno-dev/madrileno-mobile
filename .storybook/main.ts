import path from 'node:path'
import { defineMain } from '@storybook/react-native-web-vite/node'

const root = path.resolve(import.meta.dirname, '..')

export default defineMain({
  framework: {
    name: '@storybook/react-native-web-vite',
    options: {
      pluginReactOptions: {
        jsxImportSource: 'nativewind',
        babel: { plugins: ['react-native-worklets/plugin'] },
      },
    },
  },
  stories: ['../src/components/**/*.stories.tsx'],
  core: { disableTelemetry: true },
  viteFinal: (config) => ({
    ...config,
    resolve: {
      ...config.resolve,
      alias: { ...config.resolve?.alias, '@': path.join(root, 'src') },
    },
    css: { ...config.css, postcss: import.meta.dirname },
  }),
})
