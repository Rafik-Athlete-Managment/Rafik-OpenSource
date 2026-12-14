import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createRequire } from 'node:module'
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, resolve } from 'node:path'
import { secureTooling } from './tooling-security.mjs'

secureTooling({ check: true })
const require = createRequire(import.meta.url)
const expo = createRequire(require.resolve('expo/package.json'))
const cliPath = expo.resolve('@expo/cli/package.json')
const cli = createRequire(cliPath)
const schemaPath = cli.resolve('./build/src/start/server/devtools/DevToolsPlugin.schema.js')
const resultsPath = cli.resolve('./build/src/start/server/devtools/DevToolsPluginCliExtensionResults.js')
const { PluginSchema, DevToolsPluginOutputSchema } = cli(schemaPath)
const { validate } = cli('@expo/schema-utils')
const { DevToolsPluginCliExtensionResults } = cli(resultsPath)

function command(parameters = [], environments = ['cli', 'mcp']) {
  return { name: 'run', title: 'Run', environments, parameters }
}

function plugin(commands) {
  return {
    packageName: 'fixture',
    packageRoot: '/fixture',
    cliExtensions: { description: 'Synthetic test', entryPoint: 'index.js', commands },
  }
}

test('Expo plugin schemas bound command, parameter, environment and output collections', () => {
  const parameters = Array.from({ length: 64 }, (_, index) => ({
    name: `parameter-${index}`,
    type: 'text',
  }))
  assert.doesNotThrow(() => validate(PluginSchema, plugin([command(parameters)])))
  assert.throws(() => validate(PluginSchema, plugin([command([...parameters, parameters[0]])])))
  assert.throws(() => validate(PluginSchema, plugin([command([], ['cli', 'mcp', 'other'])])))
  assert.doesNotThrow(() =>
    validate(PluginSchema, plugin(Array.from({ length: 128 }, () => command()))),
  )
  assert.throws(() => validate(PluginSchema, plugin(Array.from({ length: 129 }, () => command()))))
  assert.doesNotThrow(() =>
    validate(DevToolsPluginOutputSchema, [{ type: 'text', text: 'ok', level: 'info' }]),
  )
  assert.throws(() =>
    validate(
      DevToolsPluginOutputSchema,
      Array.from({ length: 1025 }, () => ({ type: 'text', text: 'ok', level: 'info' })),
    ),
  )
})

test('Expo plugin output stays within a byte and record budget', () => {
  const results = new DevToolsPluginCliExtensionResults()
  results.append(JSON.stringify([{ type: 'text', text: 'ok', level: 'info' }]))
  assert.deepEqual(results.getOutput(), [{ type: 'text', text: 'ok', level: 'info' }])

  const large = new DevToolsPluginCliExtensionResults()
  large.append('x'.repeat(1024 * 1024))
  large.append('next')
  assert.equal(large.isTruncated(), true)
  assert.ok(large.getOutput().length <= 1024)

  const direct = new DevToolsPluginCliExtensionResults()
  assert.match(direct.parseOutputText('x'.repeat(1024 * 1024 + 1))[0].text, /byte budget/)
  assert.match(direct.parseOutputText('x\n'.repeat(1025))[0].text, /record budget/)

  const many = new DevToolsPluginCliExtensionResults()
  for (let index = 0; index < 1100; index++) many.append('ok')
  assert.equal(many.isTruncated(), true)
  assert.ok(many.getOutput().length <= 1024)
})

test('patch application is repeatable and rejects unknown package versions or file contents', () => {
  const fixture = resolve(tmpdir(), `rafik-tooling-${process.pid}`)
  try {
    const manifest = JSON.parse(
      readFileSync(new URL('./tooling-security-patches.json', import.meta.url)),
    )
    const expoPackage = resolve(fixture, 'node_modules/expo/package.json')
    const cliPackage = resolve(fixture, 'node_modules/@expo/cli/package.json')
    mkdirSync(dirname(expoPackage), { recursive: true })
    mkdirSync(dirname(cliPackage), { recursive: true })
    writeFileSync(expoPackage, JSON.stringify({ name: 'expo', version: '58.0.14' }))
    writeFileSync(cliPackage, JSON.stringify({ name: '@expo/cli', version: '58.1.25' }))

    const originals = []
    for (const patch of manifest.files) {
      let text = readFileSync(resolve(dirname(cliPath), patch.path), 'utf8')
      for (const change of [...patch.changes].reverse()) text = text.replace(change.after, change.before)
      const path = resolve(fixture, 'node_modules/@expo/cli', patch.path)
      mkdirSync(dirname(path), { recursive: true })
      writeFileSync(path, text)
      originals.push({ path, text })
    }

    assert.throws(() => secureTooling({ check: true, installationRoot: fixture }), /missing/)
    const last = originals.at(-1)
    writeFileSync(last.path, `${last.text}// unexpected`)
    assert.throws(
      () => secureTooling({ installationRoot: fixture }),
      /Unexpected dependency content/,
    )
    assert.equal(readFileSync(originals[0].path, 'utf8'), originals[0].text)

    writeFileSync(last.path, last.text)
    writeFileSync(cliPackage, JSON.stringify({ name: '@expo/cli', version: '58.1.24' }))
    assert.throws(() => secureTooling({ installationRoot: fixture }), /Review security backport/)
    writeFileSync(cliPackage, JSON.stringify({ name: '@expo/cli', version: '58.1.25' }))
    secureTooling({ installationRoot: fixture })
    secureTooling({ installationRoot: fixture })
    secureTooling({ check: true, installationRoot: fixture })
  } finally {
    rmSync(fixture, { recursive: true, force: true })
  }
})
