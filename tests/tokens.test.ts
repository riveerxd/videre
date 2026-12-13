import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const root = join(__dirname, '..')

const vueFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap(name => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? vueFiles(path) : path.endsWith('.vue') ? [path] : []
  })

const config = readFileSync(join(root, 'tailwind.config.ts'), 'utf8')

// colour value from the tailwind config
const colourValue = (name: string) => {
  const [base, shade] = name.split('-')
  const flat = config.match(new RegExp(`\\n\\s+${base}: '([^']+)'`))
  if (flat && !shade) return flat[1]
  const block = config.match(new RegExp(`\\n\\s+${base}: \\{([^}]+)\\}`))
  return block?.[1].match(new RegExp(`${shade ?? 'DEFAULT'}: '([^']+)'`))?.[1]
}

describe('colour tokens', () => {
  it('every colour used with an opacity modifier can take one', () => {
    const files = [...vueFiles(join(root, 'components')), ...vueFiles(join(root, 'pages'))]
    const used = new Set<string>()
    for (const file of files) {
      for (const m of readFileSync(file, 'utf8').matchAll(/\b(?:bg|text|border|ring|from|via|to|shadow|outline)-([a-z]+(?:-[a-z]+)?)\/\d+/g)) {
        if (!['white', 'black', 'transparent'].includes(m[1])) used.add(m[1])
      }
    }
    expect(used.size).toBeGreaterThan(0)
    for (const name of used) {
      const value = colourValue(name)
      expect(value, name).toBeDefined()
      expect(value!.startsWith('var(') && !value!.includes('<alpha-value>'), `${name} is ${value}`).toBe(false)
    }
  })
})
