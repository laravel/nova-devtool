---
name: nova-component-development
description: Build, compile and preview Laravel Nova 6 components (fields, cards, tools, filters, resource tools) in a standalone package using Nova Devtool, Orchestra Workbench and Vite or Laravel Mix.
---

# Nova Component Development

## When to use this skill

Use this skill when working on a third-party Laravel Nova component package (a custom field, card, tool, resource tool, filter, dashboard or metric) that requires `laravel/nova-devtool`, for example when:

- setting up a Nova workbench to preview the component;
- compiling the component's JavaScript and CSS with Vite or Laravel Mix;
- generating Nova resources, actions, filters, lenses or metrics for the workbench;
- migrating a component from Laravel Mix to Vite;
- enabling Vue DevTool or hot module replacement.

A component package has no Laravel application of its own. Run every command through Testbench (`php vendor/bin/testbench ...`), never `php artisan`.

## Setting up the workbench

```shell
php vendor/bin/testbench nova:devtool setup
composer run serve
```

`setup` installs Nova Devtool's NPM package for the component's bundler, then runs `workbench:install` to create a `workbench` directory with a Nova installation, a `User` resource and a `testbench.yaml` file. `composer run serve` builds the workbench (migrations, seeders, Nova assets) and serves Nova at `/nova`.

To log in automatically, set the user in `testbench.yaml`:

```yaml
workbench:
  start: /nova
  user: nova@laravel.com
```

Register the component in the workbench's `workbench/app/Providers/NovaServiceProvider.php`, or in a workbench resource under `workbench/app/Nova`, so it can be previewed.

## Generating Nova classes

Nova's generators are available through Testbench. Pass `--preset=workbench` to generate into the workbench instead of the package's `src`:

```shell
php vendor/bin/testbench nova:resource Post --preset=workbench
php vendor/bin/testbench nova:action PublishPost --preset=workbench
```

Available generators: `nova:resource`, `nova:base-resource`, `nova:action`, `nova:filter`, `nova:lens`, `nova:dashboard`, `nova:value`, `nova:trend`, `nova:partition`, `nova:progress`, `nova:table`, `nova:repeatable` and `nova:policy`.

## Compiling assets

Install exactly one bundler package as `laravel-nova-devtool`. It is installed from Composer's `vendor` directory, so it always matches the installed Nova Devtool:

```shell
# Vite (recommended)
npm install --save-dev "laravel-nova-devtool@file:vendor/laravel/nova-devtool/vite"

# Laravel Mix
npm install --save-dev "laravel-nova-devtool@file:vendor/laravel/nova-devtool/mix"
```

`php vendor/bin/testbench nova:devtool install` installs the right one, detecting the bundler from `vite.config.*` or `webpack.mix.js`. For pnpm, Yarn or Bun, pass `--package-manager=pnpm|yarn|bun`, or let the `nova:devtool` commands detect it from `package.json` or the lockfile. When installing manually, also install the required peers listed in the package's `package.json` (the bundler and its plugins): Yarn doesn't install peer dependencies, pnpm keeps them out of the component's reach, and NPM skips them when `vendor/laravel/nova-devtool` is a symlink. The `nova:devtool` commands install them for you. Compiling assets requires Node.js 22.12+ (or Bun compatible with it).

### Vite

```js
// vite.config.mjs
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import nova from 'laravel-nova-devtool'

export default defineConfig({
  plugins: [
    vue(),
    nova({
      input: 'resources/vue/field.js',
    }),
  ],
})
```

Register the assets from the component's service provider:

```php
use Laravel\Nova\Events\ServingNova;
use Laravel\Nova\Nova;

Nova::serving(function (ServingNova $event) {
    Nova::vite('my-field', __DIR__.'/../dist');
});
```

Rules for the Vite plugin:

- Use exactly one JavaScript entrypoint. Import the component's CSS from it rather than adding a CSS entry.
- `outDir` defaults to `dist`. Commit the compiled `dist` assets, and add `/dist/hot` to `.gitignore`.
- `vue`, `laravel-nova`, `laravel-nova-ui/vue`, `laravel-nova-util` and `@inertiajs/vue3` are read from the globals Nova exposes. Don't bundle another copy of Vue or Inertia: import `router`, `usePage()` and `useForm()` from `@inertiajs/vue3` and they use Nova's router and page. Map extra modules to window globals with the `globals` option.
- While `npm run dev` (`vite`) is running, Nova loads the assets from the Vite dev server. Run `npm run build` before committing.

### Vue and React themes

Nova has its interface in Vue, the default, and in React (`NOVA_THEME=react`). A component only works with the theme it was made for. For a component for React only, use `nova({ theme: 'react', input: 'resources/react/field.jsx' })` without `@vitejs/plugin-vue`, and register it with `Nova::vite('my-field', __DIR__.'/../dist')->forTheme('react')`. For both, give the plugin an entrypoint for each:

```js
nova({
  vue: 'resources/vue/field.js',
  react: 'resources/react/field.jsx',
})
```

They compile to `dist/vue` and `dist/react`, so register both:

```php
Nova::vite('my-field', __DIR__.'/../dist/vue');
Nova::vite('my-field', __DIR__.'/../dist/react')->forTheme('react');
```

- `react`, `react-dom`, `@inertiajs/react`, `laravel-nova/react` and `laravel-nova-ui/react` are read from Nova. Don't install or bundle React.
- React components receive props instead of using Nova's mixins, such as `value`, `schema` and `onChange` for a form field.
- The `component:*` generators create components for both themes. Pass `--theme=vue` or `--theme=react` for one, or `--mix` for Vue only.
- To preview the React version in the workbench, add `NOVA_THEME=react` under `env` in `testbench.yaml`.

### Laravel Mix

```js
// webpack.mix.js
let mix = require('laravel-mix')

mix.extend('nova', new require('laravel-nova-devtool'))
```

Register the assets with `Nova::mix('my-field', __DIR__.'/../dist/mix-manifest.json')`. While `mix watch --hot` is running, Nova loads them from webpack's dev server. It writes the dev server's URL to `dist/hot` and fails if the `dist` directory doesn't exist, so create `dist` first. Components using the `unique` PostCSS plugin require it from `laravel-nova-devtool/unique`.

Nova 6 has no Vuex store. A Mix component that must keep using `$store`, `Nova.store` or Vuex's helpers can `import 'laravel-nova-devtool/vuex'` at the top of its JavaScript entrypoint. It isn't available with Vite: use `Nova.useNovaStore()`, `Nova.useNotificationsStore()` and `Nova.useFilterStore(name)` in new code, and before migrating to Vite.

### Migrating from Laravel Mix to Vite

```shell
php vendor/bin/testbench nova:devtool migrate-to-vite
```

This replaces `webpack.mix.js` with `vite.config.mjs`, updates the `package.json` scripts, and replaces `Nova::mix()` with `Nova::vite()`. It changes nothing when the component can't be migrated automatically: when it has more than one entrypoint, uses `require()` or `process.env.MIX_*`, or uses `Nova::mix()` with specific assets. `Nova::vite()` requires a Nova release supporting Vite, so raise the component's `laravel/nova` requirement after migrating.

## Vue DevTool and hot module replacement

Nova ships a production build of Vue. To use Vue DevTool, and to hot-update Vue components while the dev server runs (`vite` or `mix watch --hot`):

```shell
php vendor/bin/testbench nova:devtool enable-vue-devtool
php vendor/bin/testbench nova:devtool disable-vue-devtool
```

Until it is enabled, changing a Vue component reloads the page. Style changes are always applied without a reload, and changes to the JavaScript entrypoint always reload the page.

## TypeScript

Run `php vendor/bin/testbench nova:devtool tsconfig` to add a `tsconfig.json` that generates type declarations from Nova's JavaScript. The bundler packages also ship types for Nova's globals (`Nova`, `AppConfig`, `Form`, `Errors`).

## Common mistakes

- Running `php artisan` in the package. Use `php vendor/bin/testbench`.
- Installing both the `vite` and `mix` packages. A component uses one bundler.
- Importing Vue or Nova packages into the bundle instead of relying on Nova's globals.
- Forgetting `npm run build` before committing, which leaves `dist` out of date.
- Generating Nova classes without `--preset=workbench`, which puts preview-only resources in `src`.
