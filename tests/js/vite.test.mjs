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
    assert.equal(globals(options)['laravel-nova/ui/vue'], 'LaravelNovaUi')
    assert.equal(globals(options)['laravel-nova/util'], 'LaravelNovaUtil')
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
    'laravel-nova/ui/react': 'LaravelNovaUi',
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

const both = { vue: 'resources/vue/field.js', react: 'resources/react/field.jsx' }

test('it compiles each theme in its own environment', async () => {
  const { build, builder, environments } = configure(both)
  const [vue, react] = Object.values(environments)
  const built = []

  await builder.buildApp({
    environments: { client: 'vue', react: 'react', ssr: 'unrelated' },
    build: async environment => built.push(environment),
  })

  assert.equal(build, undefined)
  assert.deepEqual(built, ['vue', 'react'])
  assert.deepEqual([vue.build.outDir, react.build.outDir], ['dist/vue', 'dist/react'])
  assert.deepEqual(vue.build, { ...configure(both.vue).build, outDir: 'dist/vue' })
  assert.deepEqual(react.build, {
    ...configure({ theme: 'react', input: both.react }).build,
    outDir: 'dist/react',
  })
})

test('it compiles a component for one theme to the output directory itself', () => {
  assert.deepEqual(
    configure({ react: both.react }).build,
    configure({ theme: 'react', input: both.react }).build
  )
  assert.deepEqual(configure({ vue: both.vue }).build, configure(both.vue).build)
  assert.equal(configure(both.vue).build.outDir, 'dist')
})

test('it only gives a file the modules of its theme from the dev server', () => {
  const plugin = nova(both).find(plugin => plugin.name === 'laravel-nova-devtool:globals')
  const context = {
    parse: () => ({
      body: [
        {
          type: 'ImportDeclaration',
          source: { value: 'react' },
          start: 0,
          end: 25,
          specifiers: [{ type: 'ImportDefaultSpecifier', local: { name: 'React' } }],
        },
      ],
    }),
    error: message => {
      throw new Error(message)
    },
  }
  const transform = file => plugin.transform.call(context, "import React from 'react'", file)

  plugin.configResolved({ root: '/component' })

  for (const file of ['/component/resources/react/pages/Tool.jsx', '/component/resources/js/shared.js']) {
    assert.equal(transform(file).code, 'const React = window.React;')
  }

  assert.throws(() => transform('/component/resources/vue/field.js'), /comes from Nova in the other theme/)
})

test('it refuses to mix the options for one theme and for both', () => {
  assert.throws(() => nova({ ...both, input: 'resources/js/field.js' }), /can't be used together/)
  assert.throws(() => nova({ react: both.react, theme: 'react' }), /can't be used together/)
  assert.throws(() => nova({}), /missing configuration for "input"/)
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
