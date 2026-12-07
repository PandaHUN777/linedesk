import { expect, it, vi } from 'vitest'
import { sourceFiles } from './scan.ts'

vi.mock('node:path', async importOriginal => {
  const path = await importOriginal<typeof import('node:path')>()
  return { ...path, relative: path.win32.relative, sep: path.win32.sep }
})

it('returns baseline-compatible paths when relative paths use Windows separators', () => {
  const files = sourceFiles('packages/i18n/src')

  expect(files).toContain('packages/i18n/src/index.ts')
  expect(files).not.toContain('packages\\i18n\\src\\index.ts')
  expect(files).not.toContain('packages/i18n/src/index.test.ts')
})
