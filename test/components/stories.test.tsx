/// <reference types="node" />
import { render } from '@testing-library/react-native'
import fs from 'node:fs'
import path from 'node:path'
import type { ComponentType } from 'react'

jest.mock('../../global.css', () => ({}))
jest.mock('../../.storybook/preview.css', () => ({}))

const ROOT = path.resolve(__dirname, '..', '..')
const files = fs.globSync('src/components/**/*.stories.tsx', { cwd: ROOT }).sort()

type Story = { Component: ComponentType }
const isStory = (value: unknown): value is Story =>
  typeof value === 'object' && value !== null && 'Component' in value

it('finds the stories', () => {
  expect(files.length).toBeGreaterThan(0)
})

describe.each(files)('%s', (file) => {
  const stories = Object.entries(
    jest.requireActual<Record<string, unknown>>(path.join(ROOT, file)),
  ).flatMap(([name, value]) => (isStory(value) ? [{ name, story: value }] : []))

  it('has stories', () => {
    expect(stories.length).toBeGreaterThan(0)
  })

  it.each(stories)('renders $name', async ({ story }) => {
    const { toJSON } = await render(<story.Component />)
    expect(toJSON()).not.toBeNull()
  })
})
