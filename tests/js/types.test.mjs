import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'

test('the type definitions match how components use Nova', () => {
  const root = fileURLToPath(new URL('../..', import.meta.url))

  const { status, stdout } = spawnSync(
    process.execPath,
    ['node_modules/typescript/bin/tsc', '-p', 'tests/types'],
    { cwd: root, encoding: 'utf8' }
  )

  assert.equal(status, 0, stdout)
})
