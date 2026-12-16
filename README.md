![Nova Devtool](https://banners.beyondco.de/Nova%20Devtool.png?theme=light&packageManager=composer+require&packageName=laravel%2Fnova-devtool&pattern=cage&style=style_1&description=Devtool+for+Laravel+Nova+Components+Development&md=1&showWatermark=0&fontSize=100px&images=https%3A%2F%2Flaravel.com%2Fimg%2Flogomark.min.svg)

## Installation

You can install the Nova tool via Composer:

```shell
composer require --dev laravel/nova-devtool
```

Once installed, you can run the following to add the NPM package (`laravel-nova-devtool`), shipped with the Composer package, to NPM's `package.json`:

```shell
npm install --save-dev "vendor/laravel/nova-devtool"
```

### Compiling Assets

Nova Devtool supports compiling component assets using either [Vite](https://vite.dev) or [Laravel Mix](https://laravel-mix.com). Install the one used by your component: each command installs the bundler and everything it needs.

Nova Devtool's NPM packages are installed from the Composer `vendor` directory. Add `install-links=true` to the component's `.npmrc`, so NPM installs them, and their dependencies, like any other package:

```ini
install-links=true
```

NPM then keeps a copy of these packages in `node_modules`: after updating Nova Devtool using Composer, run `npm update` to refresh it. NPM only refreshes the copy when the package's version changes, which every Nova Devtool release does, and `npm install` always keeps the previous copy.

The `laravel-nova-devtool` package itself also resolves to the bundler's entry: `import` (e.g. from `vite.config.mjs`) loads the Vite plugin, while `require()` (e.g. from `webpack.mix.js`) loads the Laravel Mix extension. It doesn't install the bundler though, so prefer the `vite` or `mix` packages below.

#### Vite

```shell
npm install --save-dev "vendor/laravel/nova-devtool/vite"
```

```js
// vite.config.mjs
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import nova from 'laravel-nova-devtool-vite'

export default defineConfig({
  plugins: [
    vue(),
    nova({
      input: 'resources/js/field.js',
    }),
  ],
})
```

Then register the compiled assets from the component's service provider using `Nova::vite('my-field', __DIR__.'/../dist')`. While `npm run dev` (`vite`) is running, Nova loads the assets from the Vite dev server.

#### Laravel Mix

```shell
npm install --save-dev "vendor/laravel/nova-devtool/mix"
```

```js
// webpack.mix.js
let mix = require('laravel-mix')

mix.extend('nova', new require('laravel-nova-devtool-mix'))
```

## Usage

### Setup Laravel Nova Workbench

Laravel Nova Devtool can setup a basic Laravel Nova installation using `workbench` directory via [Orchestra Workbench](https://github.com/orchestral/workbench). To start the installation you can run the following command:

```shell
php vendor/bin/testbench nova:devtool setup
```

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

### Install Axios, Lodash, Tailwind CSS or Vue

To simplify the installation, you can run the following command:

```shell
php vendor/bin/testbench nova:devtool install
```

### Enables Vue DevTool for Laravel Nova

By default, Laravel Nova ship with JavaScript compiled for production without Vue DevTool. In order to enable Vue DevTool, you need to run the following command:

```shell
php vendor/bin/testbench nova:devtool enable-vue-devtool
```

### Disables Vue DevTool for Laravel Nova

To reverse the above action, you need to run the following command:

```shell
php vendor/bin/testbench nova:devtool disable-vue-devtool
```

## Upgrading to 2.x

Nova Devtool 2.x no longer installs Laravel Mix. Components compiled using Laravel Mix should install it using the `mix` package, and require the Mix extension from it in `webpack.mix.js`. Add `install-links=true` to the component's `.npmrc` first (see [Compiling Assets](#compiling-assets)):

```shell
echo "install-links=true" >> .npmrc
npm install --save-dev "vendor/laravel/nova-devtool/mix"
```

```diff
let mix = require('laravel-mix')

-mix.extend('nova', new require('laravel-nova-devtool'))
+mix.extend('nova', new require('laravel-nova-devtool-mix'))
```

You may then remove `laravel-mix`, `vue-loader`, `webpack` and `@vue/compiler-sfc` from the component's own `package.json`, if present.

Alternatively, components may switch to Vite, see [Compiling Assets](#compiling-assets).

## Upgrading from Nova 4

Nova Devtool ships the Laravel Mix extension in its `mix` package (see [Compiling Assets](#compiling-assets)) instead of publishing a `nova.mix.js` file in each 3rd-party component. For external 3rd-party component you just need to include change the following code in `webpack.mix.js`:

```diff
let mix = require('laravel-mix')

-require('./nova.mix')
+mix.extend('nova', new require('laravel-nova-devtool-mix'))

mix
  .setPublicPath('dist')

  // ...
```

Finally, you can remove the existing `nova.mix.js` from the component root directory.
