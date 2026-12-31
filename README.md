![Nova Devtool](https://banners.beyondco.de/Nova%20Devtool.png?theme=light&packageManager=composer+require&packageName=laravel%2Fnova-devtool&pattern=cage&style=style_1&description=Devtool+for+Laravel+Nova+Components+Development&md=1&showWatermark=0&fontSize=100px&images=https%3A%2F%2Flaravel.com%2Fimg%2Flogomark.min.svg)

## Installation

Nova Devtool 2.x requires PHP 8.2+, Laravel 12 or 13, Laravel Nova 6, and Node.js 22.12+ (or [Bun](https://bun.sh) compatible with it) to compile component assets. The `nova:devtool` commands installing NPM packages (`setup`, `install` and `migrate-to-vite`) and the `component:*` commands refuse to run using an older Node.js.

You can install the Nova tool via Composer:

```shell
composer require --dev laravel/nova-devtool:^2.0
```

Once installed, add the NPM package shipped with the Composer package to your component's `package.json`, for the bundler that compiles it (see [Compiling Assets](#compiling-assets)):

```shell
npm install --save-dev "@laravel-nova/vite@file:vendor/laravel/nova-devtool/vite"
```

### Compiling Assets

Nova Devtool supports compiling component assets using either [Vite](https://vite.dev) or [Laravel Mix](https://laravel-mix.com). Install the one used by your component: each command installs the bundler and everything it needs.

Nova Devtool's NPM packages are installed from the Composer `vendor` directory: NPM links them, so they're always up to date with the installed Nova Devtool. The bundler and its tooling are installed alongside, in the component's own `node_modules`.

The component imports the Vite plugin from `@laravel-nova/vite`, or requires the Laravel Mix extension from `@laravel-nova/mix`. It normally installs one of them, instead of the root `laravel-nova-devtool` package.

For TypeScript, include `vendor/laravel/nova-devtool/types` in the component's `tsconfig.json`. It has the types of `laravel-nova` and its modules, and `laravel-nova/types` for the global `Nova` object. The types of Nova's API are in a package of Nova itself, which can be installed alongside:

```shell
npm install --save-dev "@laravel-nova/api@file:vendor/laravel/nova/resources/api"
```

#### Installing Peer Dependencies

The bundler and its plugins are peer dependencies of the package, which the component's own `vite.config.mjs` or `webpack.mix.js` imports. NPM installs them, unless `vendor/laravel/nova-devtool` is a symlink (e.g. when Nova Devtool is installed from a Composer `path` repository); Yarn doesn't install them, and pnpm keeps them out of the component's reach. To be safe, install the required peer dependencies listed in the package's `package.json` alongside it:

```shell
npm install --save-dev "@laravel-nova/vite@file:vendor/laravel/nova-devtool/vite" vite @vitejs/plugin-vue vue @vue/compiler-sfc postcss postcss-import autoprefixer
```

#### Using pnpm, Yarn or Bun

The commands below use NPM, but the packages can also be installed using [pnpm](https://pnpm.io), [Yarn](https://yarnpkg.com) or [Bun](https://bun.sh), along with the required peer dependencies:

```shell
pnpm add --save-dev "@laravel-nova/vite@file:vendor/laravel/nova-devtool/vite" vite @vitejs/plugin-vue vue @vue/compiler-sfc postcss postcss-import autoprefixer
```

Nova Devtool's `nova:devtool` commands install the required peer dependencies for you, using any package manager: the package manager is detected from the `packageManager` field of `package.json`, then from the lockfile (`pnpm-lock.yaml`, `yarn.lock`, `bun.lock` or `bun.lockb`), defaulting to NPM. You may also pass the `--package-manager` option (`npm`, `pnpm`, `yarn` or `bun`):

```shell
php vendor/bin/testbench nova:devtool setup --package-manager=pnpm
```

> [!NOTE]
> pnpm installs the package from the `vendor` directory as hard links rather than a link to the directory, so reinstall it (`pnpm install`) after updating Nova Devtool using Composer.

#### Vite

```shell
npm install --save-dev "@laravel-nova/vite@file:vendor/laravel/nova-devtool/vite"
```

```js
// vite.config.mjs
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import nova from '@laravel-nova/vite'

export default defineConfig({
  plugins: [
    vue(),
    nova({
      input: 'resources/vue/field.js',
    }),
  ],
})
```

Then register the compiled assets from the component's service provider using `Nova::vite('my-field', __DIR__.'/../dist')`. While `npm run dev` (`vite`) is running, Nova loads the assets from the Vite dev server. Assets imported by the component, such as images and fonts, are loaded from the dev server too: the plugin sets Vite's `server.origin` to the dev server's URL, unless `vite.config.mjs` sets it.

##### Components for Nova's React Theme

A component only works with the theme it was made for. Set the `theme` option to compile one for Nova's React theme, which doesn't need `@vitejs/plugin-vue`:

```js
// vite.config.mjs
import { defineConfig } from 'vite'
import nova from '@laravel-nova/vite'

export default defineConfig({
  plugins: [
    nova({
      theme: 'react',
      input: 'resources/react/field.jsx',
    }),
  ],
})
```

Then name the theme when registering the assets: `Nova::vite('my-field', __DIR__.'/../dist')->forTheme('react')`.

The component imports `react`, `react-dom`, `@inertiajs/react`, `laravel-nova/react` and `laravel-nova/ui/react` from Nova, so it shares Nova's copy of React and doesn't install its own. The page is reloaded when a React component changes.

Components may import from their own sources with `~vue/` for `resources/vue`, `~react/` for `resources/react`, and `~js/` for `resources/js`, such as code that both versions share. `@/` is `resources/js` too.

##### Components for Both Themes

Give the plugin an entrypoint for each theme, instead of `input` and `theme`:

```js
// vite.config.mjs
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import nova from '@laravel-nova/vite'

export default defineConfig({
  plugins: [
    vue(),
    nova({
      vue: 'resources/vue/field.js',
      react: 'resources/react/field.jsx',
    }),
  ],
})
```

`vite build` compiles them to `dist/vue` and `dist/react`, and one dev server serves both. Register them together from the component's service provider:

```php
Nova::vite('my-field', [
    'vue' => __DIR__.'/../dist/vue',
    'react' => __DIR__.'/../dist/react',
]);
```

Add `/dist/vue/hot` and `/dist/react/hot` to `.gitignore`.

> [!NOTE]
> The dev server can't load the Vue version of such a component when it bundles its own copy of React. Compile each version with its own Vite configuration instead, using `input` and `theme`, with `outDir: 'dist/vue'` and `outDir: 'dist/react'`.

##### Hot Module Replacement

While the Vite dev server is running, changes to the component's styles are applied without reloading the page. Changes to its Vue components are hot-updated, keeping their state, once Nova runs a development build of Vue:

```shell
php vendor/bin/testbench nova:devtool enable-vue-devtool
```

Nova ships a production build of Vue, which can't hot-update components: until Vue DevTool is enabled, the page is reloaded when a Vue component changes instead. Changes to the JavaScript entrypoint itself always reload the page.

#### Laravel Mix

```shell
npm install --save-dev "@laravel-nova/mix@file:vendor/laravel/nova-devtool/mix"
```

```js
// webpack.mix.js
let mix = require('laravel-mix')

mix.extend('nova', new require('@laravel-nova/mix'))
```

While `mix watch --hot` is running, Nova loads the assets registered using `Nova::mix()` from webpack's dev server, which requires a Laravel Nova release supporting it. Changes to the component's styles are then applied without reloading the page. Changes to its Vue components are hot-updated, keeping their state, once Nova runs a development build of Vue (see [Enables Vue DevTool for Laravel Nova](#enables-vue-devtool-for-laravel-nova)). Nova ships a production build of Vue, which can't hot-update components: until Vue DevTool is enabled, the page is reloaded when a Vue component changes instead.

> [!NOTE]
> `mix watch --hot` writes the dev server's URL to `dist/hot`, and fails if the `dist` directory doesn't exist.

Components using the `unique` PostCSS plugin can require it from `@laravel-nova/vite/unique` or `@laravel-nova/mix/unique`.

##### Vuex

Laravel Nova 6 replaced its Vuex store with [Pinia](https://pinia.vuejs.org), so `$store`, `Nova.store`, the `store` argument of `Nova.booting()` and Vuex's `useStore()` are no longer available. A component staying on Laravel Mix can keep using them by importing the compatibility store at the top of its JavaScript entrypoint:

```js
// resources/js/field.js
import '@laravel-nova/mix/vuex'

Nova.booting((app, store) => {
  // ...
})
```

It reads and updates Nova's Pinia stores, so filters, the current user and notifications stay in sync with Nova. Vuex's map helpers and `registerModule()` work too, but Vuex plugins (`subscribe()` and `subscribeAction()`) don't. It does nothing on Nova 5, which has its own Vuex store, so the compiled component works on both. Components importing Vuex's helpers should have `vuex` in their own `package.json`.

The compatibility store is only available with the `mix` package. Before migrating a component to Vite, replace it with Nova's stores:

| Vuex | Nova 6 |
| --- | --- |
| `$store.getters.currentUser` | `Nova.useNovaStore().currentUser` |
| `$store.getters['nova/notifications']` | `Nova.useNotificationsStore().notifications` |
| `` $store.getters[`${resourceName}/getFilter`](key) `` | `Nova.useFilterStore(resourceName).getFilter(key)` |
| `` $store.commit(`${resourceName}/updateFilterState`, payload) `` | `Nova.useFilterStore(resourceName).updateFilterState(payload)` |

## Usage

### Creating Nova Components

Nova Devtool can create a new Nova component as a standalone Composer package, without a Laravel application, using [cpx](https://cpx.dev):

```shell
cpx laravel/nova-devtool:^2.0 component:tool acme/price-tracker
```

The following commands are available, each expecting the component's Composer package name (`vendor/name`):

| Command                    | Creates         |
|----------------------------|-----------------|
| `component:tool`           | A tool          |
| `component:resource-tool`  | A resource tool |
| `component:field`          | A field         |
| `component:filter`         | A custom filter |
| `component:card`           | A card          |
| `component:asset`          | An asset        |
| `component:plugin`         | A plugin        |

A plugin extends `Laravel\Nova\Plugin`, registers its page and API routes in its `routes()` method, and its scripts and styles in its `serving()` method. Its service provider adds it to Nova with `Nova::uses()`. Plugins are always compiled using Vite.

The component is created in a directory named after it in the current directory, unless you pass the `--path` option. Its PHP namespace defaults to its vendor and name (e.g. `Acme\PriceTracker`), unless you pass the `--namespace` option:

```shell
cpx laravel/nova-devtool:^2.0 component:field acme/color-picker --path=packages/color-picker --namespace="Acme\\Nova\\ColorPicker"
```

The component's class is named after it (e.g. `PriceTracker`). When that name is also used by a class the component imports, such as `Card` for the `acme/card` card, the import is aliased (`use Laravel\Nova\Card as NovaCard;`). Names giving a class name PHP doesn't allow (e.g. `acme/list` or `acme/3d-viewer`) are refused.

Components support both of Nova's themes, Vue and React (see [Components for Both Themes](#components-for-both-themes)). Pass the `--theme` option to create one for a single theme:

```shell
cpx laravel/nova-devtool:^2.0 component:field acme/color-picker --theme=vue
cpx laravel/nova-devtool:^2.0 component:field acme/color-picker --theme=react
```

The sources for each theme are in `resources/vue` and `resources/react`. Components for React are always compiled using Vite, so the `--mix` option creates a component for Vue only. To preview the React version in Nova Workbench, set the theme in `testbench.yaml` once it's created:

```yaml
env:
  - NOVA_THEME=react
```

Components are compiled using Vite, or using Laravel Mix when you pass the `--mix` option. The component's `package.json` installs Nova Devtool's package for the bundler, along with its required peer dependencies. The command refuses to create a component in a directory that isn't empty, unless you pass the `--force` option. When Nova Devtool is already installed, you may also run the commands using `vendor/bin/nova-devtool`.

Once created, install the component's dependencies and setup Nova Workbench to start developing it:

```shell
cd price-tracker
composer install
npm install
php vendor/bin/testbench nova:devtool setup
composer run serve
```

### Setup Laravel Nova Workbench

Laravel Nova Devtool can setup a basic Laravel Nova installation using `workbench` directory via [Orchestra Workbench](https://github.com/orchestral/workbench). To start the installation you can run the following command:

```shell
php vendor/bin/testbench nova:devtool setup
```

This also installs Nova Devtool's NPM package for the bundler used by the component (see [Compiling Assets](#compiling-assets)): it's detected from `vite.config.*` or `webpack.mix.js`, otherwise you'll be asked which one to use (Vite when not interactive). You may also pass the `--vite` or `--mix` option. If `laravel-nova` is already installed from the `vite` or `mix` package, it's kept as it is.

Once the installation is completed, you should be able to serve Laravel Nova by running the following command:

```shell
composer run serve
```

#### Automatically logged-in the default user

Instead of manually logging-in the user, you may also change `testbench.yaml` to automatically authenticate the user:

```diff
workbench:
  start: /nova
+ user: nova@laravel.com
  build:
```

### Install Axios, es-toolkit, Tailwind CSS or Vue

To simplify the installation, you can run the following command:

```shell
php vendor/bin/testbench nova:devtool install
```

### Enables Vue DevTool for Laravel Nova

By default, Laravel Nova ship with JavaScript compiled for production without Vue DevTool. In order to enable Vue DevTool, and hot-update Vue components while Vite's dev server is running (see [Hot Module Replacement](#hot-module-replacement)), you need to run the following command:

```shell
php vendor/bin/testbench nova:devtool enable-vue-devtool
```

### Disables Vue DevTool for Laravel Nova

To reverse the above action, you need to run the following command:

```shell
php vendor/bin/testbench nova:devtool disable-vue-devtool
```

### Migrate from Laravel Mix to Vite

Components compiled using Laravel Mix can be migrated to Vite by running the following command:

```shell
php vendor/bin/testbench nova:devtool migrate-to-vite
```

Or, without Testbench, by running [cpx](https://cpx.dev) in the component's directory, once Nova Devtool 2.x is installed in the component (`composer require --dev laravel/nova-devtool:^2.0`):

```shell
cpx laravel/nova-devtool:^2.0 migrate-to-vite
```

The command:

- replaces `webpack.mix.js` with `vite.config.mjs`, using the JavaScript entrypoint compiled by `webpack.mix.js`;
- imports the stylesheets compiled by `webpack.mix.js` from the JavaScript entrypoint;
- replaces the Laravel Mix scripts in `package.json` with `vite` (`dev`) and `vite build` (`build`, `prod` and `production`), and removes the Laravel Mix packages;
- installs `@laravel-nova/vite`;
- replaces `Nova::mix('my-component', __DIR__.'/../dist/mix-manifest.json')` with `Nova::vite('my-component', __DIR__.'/../dist')` in `src`;
- ignores `/dist/hot` and removes `dist/mix-manifest.json`.

Nothing is changed if the component can't be migrated automatically: when `webpack.mix.js` compiles more than one JavaScript entrypoint or outside of `dist`, when the component's JavaScript uses `require()`, `process.env.MIX_*` variables or `@laravel-nova/mix/vuex`, or when `Nova::mix()` registers specific assets. Laravel Mix options without an equivalent, such as `mix.webpackConfig()`, are listed to be configured in `vite.config.mjs`.

> [!IMPORTANT]
> `Nova::vite()` requires a Laravel Nova release supporting Vite. Update the `laravel/nova` requirement in the component's `composer.json`, and keep using Laravel Mix if the component supports earlier Nova releases. Then run `npm run build` (or the equivalent for your package manager) and commit the compiled `dist` assets.

### Laravel Boost

Nova Devtool ships AI guidelines and a `nova-component-development` skill for [Laravel Boost](https://laravel.com/docs/boost). They help AI agents set up the workbench, compile assets with Vite or Laravel Mix, generate Nova classes and enable hot module replacement. Boost installs them when you run its `boost:install` command and select the guidelines and skills features:

```shell
composer require --dev laravel/boost
php vendor/bin/testbench boost:install
```

## Upgrading to 2.x

Nova Devtool 2.x requires Laravel Nova 6. Which version to use depends on your Laravel Nova version:

| Nova Devtool | Laravel Nova | Laravel |
| --- | --- | --- |
| 2.x | 6 | 12 or 13 |
| 1.12+ | 5.12.3+ | 12 or 13 |
| 1.11 and earlier | 5 | 10+ |

Components compiled using 2.x read `@inertiajs/vue3` from Nova, which only Nova 6 provides. Components using Vuex should move to Nova's Pinia stores, or import the [compatibility store](#vuex).

What a component imports from Nova is now part of `laravel-nova`, and Nova Devtool's packages are `@laravel-nova/vite` and `@laravel-nova/mix`. The earlier names no longer work, so change them before you compile a component again:

| 1.x | 2.x |
| --- | --- |
| `laravel-nova-ui` | `laravel-nova/ui/vue` |
| `laravel-nova-util` | `laravel-nova/util` |
| `laravel-nova-devtool` in `vite.config.mjs` | `@laravel-nova/vite` |
| `laravel-nova-devtool` in `webpack.mix.js` | `@laravel-nova/mix` |
| `laravel-nova-devtool/unique` | `@laravel-nova/vite/unique` or `@laravel-nova/mix/unique` |
| `laravel-nova-devtool/vuex` | `@laravel-nova/mix/vuex` |
| `laravel-nova-devtool`, for types | `laravel-nova/types` |
| `laravel-nova-devtool` in `package.json` | `@laravel-nova/vite` or `@laravel-nova/mix` |

Compiled components don't need changes until then, as they read the same globals from Nova.

Nova Devtool 2.x no longer installs Laravel Mix from its root package. Components compiled using Laravel Mix should install `@laravel-nova/mix` instead, which installs Laravel Mix and everything it needs:

```shell
npm install --save-dev "@laravel-nova/mix@file:vendor/laravel/nova-devtool/mix"
```

`php vendor/bin/testbench nova:devtool install` does the same for a component with a `webpack.mix.js` file. It doesn't change `webpack.mix.js`, so require the extension from `@laravel-nova/mix` there.

You may then remove `laravel-nova-devtool`, `laravel-mix`, `vue-loader`, `webpack` and `@vue/compiler-sfc` from the component's own `package.json`, if present.

Alternatively, components may switch to Vite, see [Migrate from Laravel Mix to Vite](#migrate-from-laravel-mix-to-vite).

## Upgrading from Nova 4

Nova Devtool ships the Laravel Mix extension in its `mix` package (see [Compiling Assets](#compiling-assets)) instead of publishing a `nova.mix.js` file in each 3rd-party component. For external 3rd-party component you just need to include change the following code in `webpack.mix.js`:

```diff
let mix = require('laravel-mix')

-require('./nova.mix')
+mix.extend('nova', new require('@laravel-nova/mix'))

mix
  .setPublicPath('dist')

  // ...
```

Finally, you can remove the existing `nova.mix.js` from the component root directory.
