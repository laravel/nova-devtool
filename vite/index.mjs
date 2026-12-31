/**
 * Vite plugin for building Laravel Nova components.
 *
 * This is the Vite counterpart of the `NovaExtension` Laravel Mix extension
 * (the `mix` package), and requires Vite 8. Install it, with Vite, as
 * `laravel-nova-devtool`:
 *
 *   npm install --save-dev "laravel-nova-devtool@file:vendor/laravel/nova-devtool/vite"
 *
 *   // vite.config.mjs
 *   import { defineConfig } from 'vite'
 *   import vue from '@vitejs/plugin-vue'
 *   import nova from 'laravel-nova-devtool'
 *
 *   export default defineConfig({
 *     plugins: [vue(), nova({ input: 'resources/js/field.js' })],
 *   })
 *
 * And register the assets from the component's service provider:
 *
 *   Nova::serving(fn () => Nova::vite('custom-field', __DIR__.'/../dist'));
 *
 * Production builds are emitted as a single IIFE script (plus extracted CSS)
 * that reads `vue`, `laravel-nova`, `laravel-nova-ui/vue`, `laravel-nova-util` and
 * `@inertiajs/vue3` from the globals exposed by Nova, exactly like the Mix build. Components for
 * Nova's React theme use `theme: 'react'`, see `REACT_GLOBALS` for their modules. While the dev
 * server is running a `hot` file is written to the output directory so
 * `Nova::vite()` loads the entrypoints straight from the dev server.
 *
 * Vue components are hot-updated when Nova runs a development build of Vue
 * (`php vendor/bin/testbench nova:devtool enable-vue-devtool`), otherwise
 * the page is reloaded when they change, as it is for React components. Styles are always
 * hot-swapped.
 */
import fs from 'node:fs'
import path from 'node:path'

const VUE_GLOBALS = {
  vue: 'Vue',
  'laravel-nova': 'LaravelNova',
  // Nova's name for the components, and the earlier one that existing packages import.
  'laravel-nova-ui/vue': 'LaravelNovaUi',
  'laravel-nova-ui': 'LaravelNovaUi',
  'laravel-nova-util': 'LaravelNovaUtil',
  // Nova's copy of Inertia, so components use the router and page Nova started.
  '@inertiajs/vue3': 'InertiaVue',
}

// Only for components of the React theme: one for Vue may have its own copy of React.
const REACT_GLOBALS = {
  react: 'React',
  'react-dom': 'ReactDOM',
  'react-dom/client': 'ReactDOM',
  'react/jsx-runtime': 'ReactJSXRuntime',
  'laravel-nova/react': 'LaravelNova',
  'laravel-nova-ui/react': 'LaravelNovaUi',
  '@inertiajs/react': 'InertiaReact',
}

const THEME_GLOBALS = { vue: VUE_GLOBALS, react: REACT_GLOBALS }

const CSS_EXTENSIONS = /\.(css|less|sass|scss|styl|stylus|pcss|postcss)$/

const SHIM_PREFIX = '\0nova-global:'

const HMR_RUNTIME_ID = 'virtual:laravel-nova-devtool/hmr-runtime'

const RESOLVED_HMR_RUNTIME_ID = '\0' + HMR_RUNTIME_ID

/**
 * @param {object} options
 * @param {string|string[]} options.input Entrypoint(s), relative to the project root.
 * @param {'vue'|'react'} [options.theme] The Nova theme the component is for, defaults to `vue`.
 * @param {string} [options.outDir] Output directory, defaults to `dist`.
 * @param {Record<string, string>} [options.globals] Additional `module => window global` mappings.
 * @returns {import('vite').Plugin[]}
 */
export default function nova(options) {
  const config = typeof options === 'string' ? { input: options } : { ...options }

  if (!config.input) {
    throw new Error('laravel-nova-devtool: missing configuration for "input".')
  }

  const input = [].concat(config.input)
  const outDir = config.outDir ?? 'dist'
  const theme = config.theme ?? 'vue'

  if (!Object.hasOwn(THEME_GLOBALS, theme)) {
    throw new Error(`laravel-nova-devtool: the "theme" must be "vue" or "react", "${theme}" given.`)
  }

  const globals = { ...THEME_GLOBALS[theme], ...(config.globals ?? {}) }
  const scriptInput = input.filter(entry => !CSS_EXTENSIONS.test(entry))

  if (scriptInput.length !== 1) {
    throw new Error(
      'laravel-nova-devtool: exactly one JavaScript entrypoint is supported, import your CSS from it.'
    )
  }

  return [
    buildPlugin({ input, scriptInput, outDir, globals, theme }),
    globalsPlugin({ globals }),
    ...(theme === 'vue' ? [hmrPlugin({ scriptInput })] : []),
  ]
}

/**
 * The directory of the `@` alias: `resources/js`, or the one with the sources for a theme that has the entrypoint.
 */
function sourceDirectory([entry]) {
  return entry.match(/^(?:\.\/)?(resources\/(?:vue|react))\//)?.[1] ?? 'resources/js'
}

/**
 * Configure Vite, and manage the `hot` file used by `Nova::vite()`.
 */
function buildPlugin({ input, scriptInput, outDir, globals, theme }) {
  let resolvedConfig
  let hotFile

  return {
    name: 'laravel-nova-devtool',
    enforce: 'post',

    config(userConfig, { command }) {
      const root = userConfig.root ?? process.cwd()

      return {
        base: command === 'build' ? './' : (userConfig.base ?? '/'),
        // The dev server would otherwise import `react/jsx-dev-runtime`, which Nova doesn't have.
        ...(theme === 'react' && { oxc: { jsx: { runtime: 'automatic', development: false } } }),
        resolve: {
          // Laravel Mix resolved `.vue` files without the extension.
          extensions: ['.mjs', '.js', '.mts', '.ts', '.jsx', '.tsx', '.json', '.vue'],
          alias: { '@': path.resolve(root, sourceDirectory(scriptInput)) },
        },
        build: {
          outDir,
          emptyOutDir: true,
          manifest: 'manifest.json',
          // Extract CSS into a single stylesheet served by Nova instead of
          // injecting it at runtime from the IIFE bundle.
          cssCodeSplit: false,
          rolldownOptions: {
            input: scriptInput,
            external: Object.keys(globals),
            output: {
              format: 'iife',
              globals,
              entryFileNames: 'js/[name]-[hash].js',
              assetFileNames: 'assets/[name]-[hash][extname]',
            },
          },
        },
        optimizeDeps: {
          // Dependencies importing Vue / Nova must share Nova's instances.
          exclude: Object.keys(globals),
          rolldownOptions: {
            plugins: [depsShimPlugin(globals)],
          },
        },
        server: {
          cors: userConfig.server?.cors ?? {
            origin: [
              /^https?:\/\/(?:(?:[^:]+\.)?localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/,
              /^https?:\/\/.*\.test(:\d+)?$/,
            ],
          },
        },
      }
    },

    configResolved(config) {
      resolvedConfig = config
      hotFile = path.resolve(config.root, outDir, 'hot')
    },

    configureServer(server) {
      server.httpServer?.once('listening', () => {
        const url = (
          server.config.server.origin ??
          server.resolvedUrls?.local[0] ??
          `http://localhost:${server.config.server.port}`
        ).replace(/\/$/, '')

        // Nova serves the page, so URLs of the assets imported by the
        // component (images, fonts, CSS `url()`) must point to the dev
        // server rather than being relative to Nova's origin.
        server.config.server.origin ??= url

        fs.mkdirSync(path.dirname(hotFile), { recursive: true })
        fs.writeFileSync(hotFile, JSON.stringify({ url, input }, null, 2))

        setTimeout(() => {
          resolvedConfig.logger.info(
            `\n  Nova component assets are served from the dev server (${path.relative(resolvedConfig.root, hotFile)}).`
          )
        }, 100)
      })

      const clean = () => {
        if (fs.existsSync(hotFile)) {
          fs.rmSync(hotFile)
        }
      }

      process.on('exit', clean)
      process.on('SIGINT', () => process.exit())
      process.on('SIGTERM', () => process.exit())
      process.on('SIGHUP', () => process.exit())
    },
  }
}

/**
 * During development, rewrite `import { ref } from 'vue'` (and the Nova
 * packages) to read from the globals exposed by Nova, so components share
 * the same Vue instance as Nova itself. Production builds use Rolldown's
 * `external` + `output.globals` instead.
 */
function globalsPlugin({ globals }) {
  const specifiers = Object.keys(globals)

  return {
    name: 'laravel-nova-devtool:globals',
    apply: 'serve',
    enforce: 'post',

    transform(code, id) {
      if (id.includes('/node_modules/') || !specifiers.some(s => code.includes(s))) {
        return null
      }

      const ast = this.parse(code)
      const edits = []

      for (const node of ast.body) {
        const source = node.source?.value

        if (!source || !(source in globals)) {
          continue
        }

        if (node.type !== 'ImportDeclaration') {
          this.error(
            `Re-exporting from "${source}" is not supported in Nova components (${id}).`
          )
        }

        const global = `window.${globals[source]}`
        const statements = []
        const named = []

        for (const specifier of node.specifiers) {
          if (specifier.type === 'ImportSpecifier') {
            const imported =
              specifier.imported.type === 'Identifier'
                ? specifier.imported.name
                : JSON.stringify(specifier.imported.value)

            named.push(
              imported === specifier.local.name
                ? imported
                : `${imported}: ${specifier.local.name}`
            )
          } else {
            statements.push(`const ${specifier.local.name} = ${global};`)
          }
        }

        if (named.length > 0) {
          statements.push(`const { ${named.join(', ')} } = ${global};`)
        }

        edits.push({ start: node.start, end: node.end, text: statements.join(' ') })
      }

      if (edits.length === 0) {
        return null
      }

      let output = code

      for (const { start, end, text } of edits.reverse()) {
        output = output.slice(0, start) + text + output.slice(end)
      }

      return { code: output, map: null }
    },
  }
}

/**
 * Pre-bundled dependencies (e.g. `@heroicons/vue`) must not embed their own
 * copy of Vue either: resolve the globals to CommonJS shims.
 */
function depsShimPlugin(globals) {
  return {
    name: 'laravel-nova-devtool:deps-shim',

    resolveId(id) {
      if (id in globals) {
        return { id: SHIM_PREFIX + id }
      }
    },

    load(id) {
      if (id.startsWith(SHIM_PREFIX)) {
        return `module.exports = window.${globals[id.slice(SHIM_PREFIX.length)]}`
      }
    },
  }
}

/**
 * Hot-update Vue components through the HMR runtime (`__VUE_HMR_RUNTIME__`)
 * of the Vue build exposed by Nova. Development builds of Vue (see
 * `nova:devtool enable-vue-devtool`) provide it, but Nova ships a production
 * build without it: fall back to a full page reload when a Vue component
 * changes instead. Styles are hot-swapped by Vite either way.
 */
function hmrPlugin({ scriptInput }) {
  let entries = []

  return {
    name: 'laravel-nova-devtool:hmr',
    apply: 'serve',

    configResolved(config) {
      entries = scriptInput.map(entry => path.resolve(config.root, entry))
    },

    resolveId(id) {
      if (id === HMR_RUNTIME_ID) {
        return RESOLVED_HMR_RUNTIME_ID
      }
    },

    load(id) {
      if (id !== RESOLVED_HMR_RUNTIME_ID) {
        return null
      }

      // `@vitejs/plugin-vue` calls into `__VUE_HMR_RUNTIME__` from its HMR
      // handlers, and from the top level of a component once its template
      // changed (`_rerender_only`), so provide a stub runtime which reloads
      // the page instead.
      return `if (typeof __VUE_HMR_RUNTIME__ === 'undefined') {
  const reload = () => window.location.reload()

  globalThis.__VUE_HMR_RUNTIME__ = { createRecord: () => true, rerender: reload, reload }

  console.info(
    '[laravel-nova-devtool] Nova is using a production build of Vue, which can\\'t hot-update components: the page is reloaded when they change instead. Run \`php vendor/bin/testbench nova:devtool enable-vue-devtool\` to hot-update them.'
  )
}
`
    },

    transform(code, id) {
      if (!entries.includes(id.split('?')[0])) {
        return null
      }

      // Imported first, so the runtime is in place before the components the
      // entrypoint imports are evaluated. Kept on the first line so the
      // entrypoint's line numbers are unchanged.
      return { code: `import '${HMR_RUNTIME_ID}';` + code, map: null }
    },
  }
}
