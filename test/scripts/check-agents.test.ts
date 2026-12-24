/// <reference types="node" />
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const scripts = path.resolve(__dirname, '..', '..', 'scripts')

let root: string

function add(file: string, text: string) {
  fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true })
  fs.writeFileSync(path.join(root, file), text)
}

function run(script: string) {
  const { status, stderr } = spawnSync(process.execPath, [path.join(scripts, script), root], {
    encoding: 'utf-8',
  })
  return { status, stderr }
}

const passes = { status: 0, stderr: '' }
const list = () => fs.readFileSync(path.join(root, 'COMPONENTS.md'), 'utf-8')

beforeEach(() => {
  root = fs.mkdtempSync(path.join(os.tmpdir(), 'check-agents-'))
  add('.agents/workspace.md', '---\nrole: mobile\nsummary: A mobile app\n---\n')
  add('.agents/skills/mobile-ship/SKILL.md', '---\nname: mobile-ship\ndescription: Ship it\n---\n')
  fs.mkdirSync(path.join(root, '.claude'))
  fs.symlinkSync('../.agents/skills', path.join(root, '.claude', 'skills'))
})

afterEach(() => fs.rmSync(root, { recursive: true }))

describe('list-components', () => {
  it('lists each component file with its exports and its description', () => {
    add(
      'src/components/ui/card.tsx',
      '/**\n * One item of a collection.\n * Not a wrapper for a screen.\n */\nimport x from "x"\n\nfunction Card() {}\nfunction CardTitle() {}\n\nexport {\n  Card,\n  CardTitle,\n  type CardProps,\n}\n',
    )
    add(
      'src/components/EmptyState.tsx',
      '/** A list with nothing to show */\nexport function EmptyState() {}\nexport const emptyVariants = 1\nexport type Props = object\n',
    )
    add('src/components/theme.ts', 'export const theme = 1\n')

    expect(run('list-components.mjs')).toEqual(passes)

    expect(
      list()
        .split('\n')
        .filter((line) => line.startsWith('- ')),
    ).toEqual([
      '- `@/components/EmptyState`: A list with nothing to show. Exports `EmptyState`, `emptyVariants`.',
      '- `@/components/ui/card`: One item of a collection. Not a wrapper for a screen. Exports `Card`, `CardTitle`.',
    ])
  })
})

describe('check-agents', () => {
  it('passes when the list is current', () => {
    add('src/components/A.tsx', '/** The A. */\nexport function A() {}\n')
    run('list-components.mjs')

    expect(run('check-agents.mjs')).toEqual(passes)
  })

  it('passes without a components folder', () => {
    expect(run('check-agents.mjs')).toEqual(passes)
  })

  it('names a component without a description, also in a subfolder', () => {
    add('src/components/A.tsx', '/** The A. */\nexport function A() {}\n')
    add('src/components/ui/b.tsx', 'export function B() {}\n\n/** Not about B. */\nconst x = 1\n')
    run('list-components.mjs')

    const { status, stderr } = run('check-agents.mjs')
    expect(status).toBe(1)
    expect(stderr).toMatch(/src\/components\/ui\/b\.tsx: /)
    expect(stderr).not.toMatch(/A\.tsx/)
  })

  it('names a component that is not exported by name', () => {
    add('src/components/A.tsx', '/** The A. */\nexport default function A() {}\n')
    run('list-components.mjs')

    const { status, stderr } = run('check-agents.mjs')
    expect(status).toBe(1)
    expect(stderr).toMatch(/src\/components\/A\.tsx: export the component by name/)
  })

  it('accepts Windows line endings', () => {
    add('src/components/A.tsx', '/**\r\n * The A.\r\n */\r\nexport function A() {}\r\n')
    run('list-components.mjs')
    add('COMPONENTS.md', list().replaceAll('\n', '\r\n'))

    expect(run('check-agents.mjs')).toEqual(passes)
  })

  it('fails when a component is missing from the list', () => {
    add('src/components/A.tsx', '/** The A. */\nexport function A() {}\n')
    run('list-components.mjs')
    add('src/components/B.tsx', '/** The B. */\nexport function B() {}\n')

    const { status, stderr } = run('check-agents.mjs')
    expect(status).toBe(1)
    expect(stderr).toMatch(/COMPONENTS\.md: .*pnpm run list-components/)
  })
})
