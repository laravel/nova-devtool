## Laravel Nova Devtool

This package provides a workbench, asset compilation (Vite or Laravel Mix) and code generators for developing Laravel Nova components (fields, cards, tools, filters and metrics) as standalone packages.

- A component package has no Laravel application of its own: run every command through Testbench (`php vendor/bin/testbench ...`), never `php artisan`.
- Set up a Nova workbench with `php vendor/bin/testbench nova:devtool setup`, then preview the component with `composer run serve`.
- Generate preview-only Nova classes into the workbench with `--preset=workbench`, so they don't end up in `src`:

@verbatim
<code-snippet name="Generate a Nova resource in the workbench" lang="shell">
php vendor/bin/testbench nova:resource Post --preset=workbench
</code-snippet>
@endverbatim

- Compile assets with the `@laravel-nova/vite` NPM package (preferred), installed from `vendor/laravel/nova-devtool/vite`, or `@laravel-nova/mix`, from `vendor/laravel/nova-devtool/mix`. Register the compiled assets from the component's service provider:

@verbatim
<code-snippet name="Register a component's Vite assets" lang="php">
Nova::serving(function (ServingNova $event) {
    Nova::vite('my-field', __DIR__.'/../dist');
});
</code-snippet>
@endverbatim

- Don't bundle `vue`, `laravel-nova`, `laravel-nova/ui/vue`, `laravel-nova/util` or `@inertiajs/vue3`: they are read from the globals Nova exposes. Run `npm run build` and commit `dist` before releasing.
- Use the `nova-component-development` skill for workbench setup, bundler configuration, migrating from Laravel Mix to Vite, Vue DevTool and hot module replacement.
