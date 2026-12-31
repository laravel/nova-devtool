import assert from 'node:assert/strict'
import fs from 'node:fs'
import { test } from 'node:test'

const root = new URL('../../', import.meta.url)

const exportsOf = bundler =>
  JSON.parse(fs.readFileSync(new URL(`${bundler}/package.json`, root), 'utf8')).exports

const shared = ['./api', './api/pages', './package.json', './types', './unique']

test('each package exports its bundler, and the types that both have', () => {
  assert.deepEqual(Object.keys(exportsOf('vite')).sort(), [...shared, './vite'].sort())
  assert.deepEqual(Object.keys(exportsOf('mix')).sort(), [...shared, './mix', './vuex'].sort())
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
