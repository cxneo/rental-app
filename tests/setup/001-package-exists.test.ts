import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

const packageJsonPath = resolve(process.cwd(), 'package.json')

describe('T001 package initialization', () => {
  it('should have a package.json file', () => {
    expect(existsSync(packageJsonPath)).toBe(true)
  })

  it('should parse package.json as valid JSON', () => {
    const content = readFileSync(packageJsonPath, 'utf-8')

    expect(() => JSON.parse(content)).not.toThrow()
  })

  it('should include required root fields', () => {
    const content = readFileSync(packageJsonPath, 'utf-8')
    const packageJson = JSON.parse(content) as Record<string, unknown>

    expect(packageJson.name).toBeTypeOf('string')
    expect(packageJson.version).toBeTypeOf('string')
    expect(packageJson.dependencies).toBeTypeOf('object')
    expect(packageJson.devDependencies).toBeTypeOf('object')
  })
})
