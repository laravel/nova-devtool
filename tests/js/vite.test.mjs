import assert from 'node:assert/strict'
import path from 'node:path'
import { test } from 'node:test'
import nova from '../../vite/index.mjs'

const configure = (options, command = 'build') =>
  nova(options)[0].config({ root: '/component' }, { command })

const globals = options => configure(options).build.rolldownOptions.output.globals

test('it uses the modules of the Vue theme by default', () => {
  for (const options of ['resources/js/field.js', { input: 'resources/vue/field.js', theme: 'vue' }]) {
    assert.equal(globals(options).vue, 'Vue')
    assert.equal(globals(options)['laravel-nova-ui/vue'], 'LaravelNovaUi')
    // A component for Vue may have its own copy of React...
    assert.equal(globals(options).react, undefined)
    assert.equal(configure(options).oxc, undefined)
  }
})

test('it uses the modules of the React theme', () => {
  const options = { input: 'resources/react/field.jsx', theme: 'react' }

  assert.deepEqual(globals(options), {
    react: 'React',
    'react-dom': 'ReactDOM',
    'react-dom/client': 'ReactDOM',
    'react/jsx-runtime': 'ReactJSXRuntime',
    'laravel-nova/react': 'LaravelNova',
    'laravel-nova-ui/react': 'LaravelNovaUi',
    '@inertiajs/react': 'InertiaReact',
  })
  assert.deepEqual(configure(options).build.rolldownOptions.external, Object.keys(globals(options)))
  assert.deepEqual(configure(options, 'serve').oxc.jsx, { runtime: 'automatic', development: false })
})

test('it only has the HMR runtime of Vue for Vue components', () => {
  const names = theme => nova({ input: 'resources/js/field.js', theme }).map(plugin => plugin.name)

  assert.ok(names('vue').includes('laravel-nova-devtool:hmr'))
  assert.ok(!names('react').includes('laravel-nova-devtool:hmr'))
})

test('it adds the globals of the component', () => {
  const options = { input: 'resources/react/field.jsx', theme: 'react', globals: { lodash: '_' } }

  assert.equal(globals(options).lodash, '_')
  assert.equal(globals(options).react, 'React')
})

test('it refuses an unknown theme', () => {
  assert.throws(() => nova({ input: 'resources/js/field.js', theme: 'svelte' }), /"vue" or "react", "svelte" given/)
  assert.throws(() => nova({ input: 'resources/js/field.js', theme: 'constructor' }), /"vue" or "react"/)
})

test('it has an alias for each directory with sources', () => {
  for (const options of ['resources/js/field.js', { input: 'resources/react/field.jsx', theme: 'react' }]) {
    assert.deepEqual(configure(options).resolve.alias, {
      '@': path.resolve('/component', 'resources/js'),
      '~js': path.resolve('/component', 'resources/js'),
      '~vue': path.resolve('/component', 'resources/vue'),
      '~react': path.resolve('/component', 'resources/react'),
    })
  }
})
