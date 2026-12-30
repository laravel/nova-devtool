// Install as `laravel-nova-devtool` using `npm install --save-dev "laravel-nova-devtool@file:vendor/laravel/nova-devtool/mix"`.
class NovaExtension {
  name() {
    return 'nova-extension'
  }

  register(name) {
    this.name = name
  }

  webpackRules() {
    return {
      test: /\.(postcss)$/,
      use: [
        'vue-style-loader',
        { loader: 'css-loader', options: { importLoaders: 1 } },
        'postcss-loader',
      ],
    }
  }

  webpackConfig(webpackConfig) {
    webpackConfig.externals = {
      vue: 'Vue',
      'laravel-nova': 'LaravelNova',
      // Nova's name for the components, and the earlier one that existing packages import.
      'laravel-nova-ui/vue': 'LaravelNovaUi',
      'laravel-nova-ui': 'LaravelNovaUi',
      'laravel-nova-util': 'LaravelNovaUtil',
      // Nova's copy of Inertia, so components use the router and page Nova started.
      '@inertiajs/vue3': 'InertiaVue',
    }

    // Keep the output configured by Mix, which points `publicPath` to the dev server while
    // `mix watch --hot` is running. A unique name keeps the component's hot updates apart
    // from those of Nova's own webpack runtime.
    webpackConfig.output = {
      ...webpackConfig.output,
      uniqueName: this.name,
    }

    if (global.Mix && global.Mix.isUsing('hmr')) {
      const runtime = require.resolve('./hmr-runtime.js')

      // Evaluated first, before the components imported by the entrypoint.
      for (const [name, files] of Object.entries(webpackConfig.entry ?? {})) {
        if (Array.isArray(files) && files.some(file => /\.(c|m)?(j|t)sx?$|\.vue$/.test(file))) {
          webpackConfig.entry[name] = [runtime, ...files]
        }
      }
    }
  }
}

module.exports = NovaExtension
