import assert from 'node:assert/strict'
import fs from 'node:fs'
import { test } from 'node:test'

const root = new URL('../../', import.meta.url)

const exportsOf = bundler =>
  JSON.parse(fs.readFileSync(new URL(`${bundler}/package.json`, root), 'utf8')).exports

const shared = ['.', './package.json', './unique']

test('each package exports its bundler, and the PostCSS plugin that both have', () => {
  assert.deepEqual(Object.keys(exportsOf('vite')).sort(), shared)
  assert.deepEqual(Object.keys(exportsOf('mix')).sort(), [...shared, './vuex'])
})

test('the files of the exports exist', () => {
  for (const bundler of ['vite', 'mix']) {
    for (const target of Object.values(exportsOf(bundler))) {
      for (const file of typeof target === 'string' ? [target] : Object.values(target)) {
        assert.ok(fs.existsSync(new URL(`${bundler}/${file}`, root)), `${bundler}/${file}`)
      }
    }
  }
})
