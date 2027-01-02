import assert from 'node:assert/strict'
import fs from 'node:fs'
import { test } from 'node:test'

const read = path => fs.readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8')

test('the types of laravel-nova have everything that Nova exports', () => {
  // Generated from Nova...
  const exported = [...read('dist/vue/mixins/packages.d.ts').matchAll(/export \{([^}]*)\}/g)]
    .flatMap(([, names]) => names.split(','))
    .map(name => name.trim().split(/\s+as\s+/).pop())
    .filter(Boolean)

  // Written by hand...
  const declared = [
    ...read('types/@types/laravel-nova/index.d.ts').matchAll(/^  export (?:const|function|class) (\w+)/gm),
  ].map(([, name]) => name)

  assert.ok(exported.length > 0)
  assert.deepEqual(declared.sort(), exported.sort())
})
