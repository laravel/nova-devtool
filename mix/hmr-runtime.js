// Added to the component's entrypoints by the Nova extension while `mix watch --hot` is running.
//
// `vue-loader` hot-updates components through the HMR runtime (`__VUE_HMR_RUNTIME__`) of the
// Vue build exposed by Nova. Development builds of Vue (`nova:devtool enable-vue-devtool`)
// provide it, but Nova ships a production build without it, on which `vue-loader`'s hot
// reload code throws: provide a stub runtime which reloads the page instead.
if (typeof __VUE_HMR_RUNTIME__ === 'undefined') {
  const records = new Set()
  const reload = () => window.location.reload()

  globalThis.__VUE_HMR_RUNTIME__ = {
    // `vue-loader` reloads the component when its record already exists, that is when the
    // component is updated.
    createRecord: id => {
      if (records.has(id)) {
        return false
      }

      records.add(id)

      return true
    },
    rerender: reload,
    reload,
  }

  console.info(
    "[laravel-nova-devtool] Nova is using a production build of Vue, which can't hot-update components: the page is reloaded when they change instead. Run `php vendor/bin/testbench nova:devtool enable-vue-devtool` to hot-update them."
  )
}
