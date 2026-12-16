let fs = require('fs')

// Removes the rules whose selector is already in the given stylesheet (e.g. Nova's `app.css`).
// It uses the PostCSS instance running the plugin, so it requires nothing and works from
// the `mix` and `vite` packages too, wherever they're linked from.
module.exports = (options = {}) => {
  let selectors

  return {
    postcssPlugin: 'unique',

    Rule(rule, { postcss }) {
      if (selectors === undefined) {
        selectors = new Set()

        postcss.parse(fs.readFileSync(options.path)).walkRules(rule => {
          selectors.add(rule.selector)
        })
      }

      if (selectors.has(rule.selector)) {
        rule.remove()
      }
    },
  }
}

module.exports.postcss = true
