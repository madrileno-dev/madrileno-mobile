/// <reference types="node" />
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const script = path.resolve(__dirname, '..', '..', 'scripts', 'check-agents.mjs')

function checkRepoWith(...components: string[]) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'check-agents-'))
  const add = (file: string, text = '') => {
    fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true })
    fs.writeFileSync(path.join(root, file), text)
  }
  add('.agents/workspace.md', '---\nrole: mobile\nsummary: A mobile app\n---\n')
  add('.agents/skills/mobile-ship/SKILL.md', '---\nname: mobile-ship\ndescription: Ship it\n---\n')
  fs.mkdirSync(path.join(root, '.claude'))
  fs.symlinkSync('../.agents/skills', path.join(root, '.claude', 'skills'))
  for (const component of components) add(path.join('src/components', component))
  const { status, stderr } = spawnSync(process.execPath, [script, root], { encoding: 'utf-8' })
  fs.rmSync(root, { recursive: true })
  return { status, stderr }
}

describe('check-agents stories', () => {
  it('passes when every component has a story', () => {
    expect(checkRepoWith('A.tsx', 'A.stories.tsx', 'theme.ts')).toEqual({ status: 0, stderr: '' })
  })

  it('names a component without a story, also in a subfolder', () => {
    const { status, stderr } = checkRepoWith('A.tsx', 'A.stories.tsx', 'ui/b.tsx')
    expect(status).toBe(1)
    expect(stderr).toMatch(/src\/components\/ui\/b\.tsx: no story/)
    expect(stderr).not.toMatch(/A\.tsx/)
  })

  it('accepts the listed exceptions', () => {
    expect(checkRepoWith('RootErrorBoundary.tsx')).toEqual({ status: 0, stderr: '' })
  })

  it('passes when the folder does not exist', () => {
    expect(checkRepoWith()).toEqual({ status: 0, stderr: '' })
  })
})
