// Nova 6 replaced Vuex with Pinia. Import this file from the entrypoint of a component compiled
// using Laravel Mix to keep using `$store`, `Nova.store` and Vuex's helpers:
//
//   import 'laravel-nova-devtool/vuex'
//
// On Nova 5, which has its own Vuex store, it does nothing.
import { computed, effectScope, reactive, watch } from 'vue'

/**
 * The names Nova's own stores answered to as Vuex modules.
 *
 * Getters map a Vuex getter name to a Pinia state key or getter. Methods are
 * the Vuex mutations and actions, which are all Pinia actions now.
 */
const NOVA_MODULE = {
  getters: {
    baseUri: 'baseUri',
    currentUser: 'currentUser',
    currentUserPasswordConfirmed: 'isPasswordConfirmed',
    currentVersion: 'currentVersion',
    mainMenu: 'mainMenu',
    userMenu: 'userMenu',
    breadcrumbs: 'breadcrumbs',
    mainMenuShown: 'mainMenuShown',
    canLeaveModal: 'canLeaveModal',
    validLicense: 'validLicense',
    queryStringParams: 'queryStringParams',
  },
  methods: [
    'allowLeavingModal',
    'preventLeavingModal',
    'toggleMainMenu',
    'login',
    'logout',
    'startImpersonating',
    'stopImpersonating',
    'confirmedPasswordStatus',
    'passwordConfirmed',
    'passwordUnconfirmed',
    'assignPropsFromInertia',
    'fetchPolicies',
    'syncQueryString',
    'updateQueryString',
  ],
}

const NOTIFICATIONS_MODULE = {
  getters: {
    notifications: 'notifications',
    notificationsShown: 'notificationsShown',
    unreadNotifications: 'unreadNotifications',
  },
  methods: [
    'toggleNotifications',
    'fetchNotifications',
    'markNotificationAsUnread',
    'markNotificationAsRead',
    'deleteNotification',
    'deleteAllNotifications',
    'markAllNotificationsAsRead',
  ],
}

const FILTER_MODULE = {
  getters: Object.fromEntries(
    [
      'filters',
      'originalFilters',
      'hasFilters',
      'currentFilters',
      'currentEncodedFilters',
      'filtersAreApplied',
      'activeFilterCount',
      'getFilter',
      'getOriginalFilter',
      'getOptionsForFilter',
      'filterOptionValue',
    ].map(name => [name, name])
  ),
  methods: [
    'updateFilterState',
    'storeFilters',
    'clearFilters',
    'fetchFilters',
    'resetFilterState',
    'initializeCurrentFilterValuesFromQueryString',
  ],
}

/**
 * A Vuex-compatible view of Nova 6's Pinia stores.
 *
 * It keeps `getters`, `state`, `commit()`, `dispatch()`, `watch()` and module
 * registration working for components written against Nova 5's Vuex store.
 */
export class VuexCompatStore {
  /**
   * @param {object} nova The `Nova` instance.
   */
  constructor(nova) {
    this.nova = nova

    /**
     * Modules registered through `registerModule()`, keyed by path.
     *
     * @type {Map<string, { state: object, getters: object, mutations: object, actions: object, namespace: string, scope: import('vue').EffectScope }>}
     */
    this.modules = new Map()

    this.warned = false

    this.commit = this.commit.bind(this)
    this.dispatch = this.dispatch.bind(this)

    this.getters = this.gettersProxy('')
    this.state = this.stateProxy([])

    const store = this

    /**
     * Read by Vuex's namespaced `mapState()`, `mapGetters()`,
     * `mapMutations()` and `mapActions()` helpers.
     */
    this._modulesNamespaceMap = new Proxy(
      {},
      {
        get(target, namespace) {
          if (typeof namespace !== 'string' || !namespace.endsWith('/')) {
            return undefined
          }

          const path = namespace.slice(0, -1)

          if (store.modulesAt(path).length === 0) {
            return undefined
          }

          return { context: store.context(path) }
        },
      }
    )
  }

  /**
   * Commit a mutation, such as `toggleMainMenu` or `posts/updateFilterState`.
   *
   * @param {string|{ type: string }} type
   * @param {*} [payload]
   */
  commit(type, payload) {
    ;({ type, payload } = normalizeType(type, payload))

    const method = this.resolveMethod(type, 'mutations')

    if (!method) {
      console.error(`[laravel-nova-devtool] unknown mutation type: ${type}`)
      return
    }

    method(payload)
  }

  /**
   * Dispatch an action, such as `logout` or `posts/fetchFilters`.
   *
   * @param {string|{ type: string }} type
   * @param {*} [payload]
   * @returns {Promise<*>}
   */
  dispatch(type, payload) {
    ;({ type, payload } = normalizeType(type, payload))

    const method = this.resolveMethod(type, 'actions')

    if (!method) {
      console.error(`[laravel-nova-devtool] unknown action type: ${type}`)
      return Promise.resolve()
    }

    try {
      return Promise.resolve(method(payload))
    } catch (error) {
      return Promise.reject(error)
    }
  }

  /**
   * Watch a value computed from the store's state and getters.
   *
   * @param {(state: object, getters: object) => *} getter
   * @param {Function} callback
   * @param {object} [options]
   * @returns {Function}
   */
  watch(getter, callback, options) {
    this.deprecated()

    return watch(() => getter(this.state, this.getters), callback, options)
  }

  /**
   * Determine if a module is registered at the given path.
   *
   * @param {string|string[]} path
   * @returns {boolean}
   */
  hasModule(path) {
    this.deprecated()

    path = normalizePath(path)

    return (
      path === 'nova' ||
      path === 'nova/notifications' ||
      this.hasFilterStore(path) ||
      this.modules.has(path)
    )
  }

  /**
   * Register a Vuex module.
   *
   * @param {string|string[]} path
   * @param {object} module
   */
  registerModule(path, module) {
    this.deprecated()

    path = normalizePath(path)

    const parent = this.modules.get(parentPath(path))

    this.register(path, module, parent?.namespace ?? '')
  }

  /**
   * Register a module and its nested modules.
   *
   * A namespaced module adds its name to its parent's namespace, and one that
   * isn't uses its parent's namespace, as in Vuex.
   *
   * @private
   * @param {string} path
   * @param {object} module
   * @param {string} parentNamespace
   */
  register(path, module, parentNamespace) {
    if (this.modules.has(path)) {
      this.unregisterModule(path)
    }

    const compat = this
    const name = path.slice(path.lastIndexOf('/') + 1)
    const namespace = module.namespaced
      ? [parentNamespace, name].filter(Boolean).join('/')
      : parentNamespace

    // Shared by every component reading the module, so it isn't tied to the one registering it.
    const scope = effectScope(true)
    const state = reactive(
      (typeof module.state === 'function'
        ? module.state()
        : { ...module.state }) ?? {}
    )

    this.modules.set(path, {
      namespace,
      scope,
      state,
      getters: scope.run(() =>
        mapValues(module.getters, getter => {
          const value = computed(() =>
            getter(
              state,
              compat.gettersProxy(namespace),
              compat.state,
              compat.getters
            )
          )

          return () => value.value
        })
      ),
      mutations: mapValues(
        module.mutations,
        mutation => payload => mutation(state, payload)
      ),
      actions: mapValues(module.actions, action => payload => {
        const handler = typeof action === 'function' ? action : action.handler

        return handler.call(
          compat,
          { ...compat.context(namespace), state },
          payload
        )
      }),
    })

    for (const [childName, child] of Object.entries(module.modules ?? {})) {
      this.register(`${path}/${childName}`, child, namespace)
    }
  }

  /**
   * Unregister a module registered through `registerModule()`.
   *
   * @param {string|string[]} path
   */
  unregisterModule(path) {
    this.deprecated()

    path = normalizePath(path)

    for (const registered of [...this.modules.keys()]) {
      if (registered === path || registered.startsWith(`${path}/`)) {
        this.modules.get(registered).scope.stop()
        this.modules.delete(registered)
      }
    }
  }

  /**
   * Vuex plugins aren't supported.
   */
  subscribe() {
    this.unsupported('subscribe()')

    return () => {}
  }

  /**
   * Vuex plugins aren't supported.
   */
  subscribeAction() {
    this.unsupported('subscribeAction()')

    return () => {}
  }

  /**
   * Determine if Nova has a filter store with the given name: a resource's URI
   * key, or `{resource}:{relationship}` for a relationship index.
   *
   * `Nova.useFilterStore()` defines a store on first use, so it can't tell.
   *
   * @private
   * @param {string} name
   * @returns {boolean}
   */
  hasFilterStore(name) {
    const [uriKey] = name.split(':')

    return (
      `nova.filters.${name}` in this.nova.pinia.state.value ||
      (this.nova.config('resources') ?? []).some(
        resource => resource.uriKey === uriKey
      )
    )
  }

  /**
   * Get the modules whose Vuex names live in the given namespace.
   *
   * @private
   * @param {string} namespace
   * @returns {Array<{ getters: object, mutations: object, actions: object }>}
   */
  modulesAt(namespace) {
    const modules = []

    if (namespace === '') {
      modules.push(novaModule(this.nova.useNovaStore(), NOVA_MODULE))
    } else if (namespace === 'nova') {
      modules.push(
        novaModule(this.nova.useNotificationsStore(), NOTIFICATIONS_MODULE)
      )
    } else if (this.hasFilterStore(namespace)) {
      modules.push(
        novaModule(this.nova.useFilterStore(namespace), FILTER_MODULE)
      )
    }

    for (const module of this.modules.values()) {
      if (module.namespace === namespace) {
        modules.push(module)
      }
    }

    return modules
  }

  /**
   * Resolve a Vuex getter name, such as `currentUser` or `posts/getFilter`.
   *
   * @private
   */
  resolveGetter(type) {
    const [namespace, name] = splitType(type)

    for (const { getters } of this.modulesAt(namespace)) {
      if (Object.hasOwn(getters, name)) {
        return { found: true, value: getters[name]() }
      }
    }

    return { found: false, value: undefined }
  }

  /**
   * Resolve a Vuex mutation or action name to the function running it.
   *
   * @private
   * @param {string} type
   * @param {'mutations'|'actions'} kind
   */
  resolveMethod(type, kind) {
    this.deprecated()

    const [namespace, name] = splitType(type)

    for (const module of this.modulesAt(namespace)) {
      if (Object.hasOwn(module[kind], name)) {
        return module[kind][name]
      }
    }

    return null
  }

  /**
   * A proxy answering the getters of the given namespace by their short names,
   * or every getter by its full name for the root namespace.
   *
   * @private
   */
  gettersProxy(namespace) {
    const compat = this
    const prefix = namespace === '' ? '' : `${namespace}/`

    return new Proxy(
      {},
      {
        get(target, name) {
          if (typeof name !== 'string') return undefined

          compat.deprecated()

          return compat.resolveGetter(`${prefix}${name}`).value
        },

        has(target, name) {
          return (
            typeof name === 'string' &&
            compat.resolveGetter(`${prefix}${name}`).found
          )
        },
      }
    )
  }

  /**
   * A proxy of the state tree, with each module's state under its path, as
   * in Vuex: `state.currentUser`, `state.nova.notifications` and
   * `state.posts.filters`.
   *
   * @private
   * @param {string[]} segments
   */
  stateProxy(segments) {
    const compat = this
    const path = segments.join('/')

    const ownState = () => {
      if (path === '') return this.nova.useNovaStore().$state
      if (path === 'nova/notifications') {
        return this.nova.useNotificationsStore().$state
      }
      if (this.modules.has(path)) {
        return this.modules.get(path).state
      }
      if (segments.length === 1 && this.hasFilterStore(path)) {
        return this.nova.useFilterStore(path).$state
      }

      return undefined
    }

    const hasChild = name => {
      const child = path === '' ? name : `${path}/${name}`

      return (
        child === 'nova' ||
        child === 'nova/notifications' ||
        (path === '' && this.hasFilterStore(name)) ||
        [...this.modules.keys()].some(
          registered =>
            registered === child || registered.startsWith(`${child}/`)
        )
      )
    }

    return new Proxy(
      {},
      {
        get(target, name) {
          if (typeof name !== 'string') return undefined

          compat.deprecated()

          if (hasChild(name)) {
            return compat.stateProxy([...segments, name])
          }

          return ownState()?.[name]
        },

        set(target, name, value) {
          const state = ownState()

          if (!state) return false

          state[name] = value

          return true
        },

        has(target, name) {
          return hasChild(name) || name in (ownState() ?? {})
        },
      }
    )
  }

  /**
   * A Vuex module context for the given namespace.
   *
   * @private
   */
  context(namespace) {
    const prefix = namespace === '' ? '' : `${namespace}/`

    return {
      state: this.stateProxy(namespace === '' ? [] : namespace.split('/')),
      getters: this.gettersProxy(namespace),
      rootState: this.state,
      rootGetters: this.getters,
      commit: (type, payload, options) => {
        ;({ type, payload } = normalizeType(type, payload))

        return this.commit(options?.root ? type : `${prefix}${type}`, payload)
      },
      dispatch: (type, payload, options) => {
        ;({ type, payload } = normalizeType(type, payload))

        return this.dispatch(options?.root ? type : `${prefix}${type}`, payload)
      },
    }
  }

  /**
   * Warn once that the Vuex store is deprecated.
   *
   * @private
   */
  deprecated() {
    if (this.warned) return

    this.warned = true

    console.warn(
      "[laravel-nova-devtool] Nova 6 replaced its Vuex store with Pinia. `laravel-nova-devtool/vuex` keeps $store, Nova.store and Vuex's useStore() working, but use Nova.useNovaStore(), Nova.useNotificationsStore() and Nova.useFilterStore(name) instead."
    )
  }

  /**
   * @private
   */
  unsupported(feature) {
    console.warn(`[laravel-nova-devtool] The Vuex store's ${feature} isn't supported.`)
  }
}

/**
 * One of Nova's own stores, whose mutations and actions are all Pinia actions
 * of the same name, so either `commit()` or `dispatch()` reaches them.
 */
function novaModule(store, { getters, methods }) {
  const actions = Object.fromEntries(
    methods.map(name => [name, payload => store[name](payload)])
  )

  return {
    getters: mapValues(getters, key => () => store[key]),
    mutations: actions,
    actions,
  }
}

/**
 * @param {object|undefined} object
 * @param {Function} callback
 * @returns {object}
 */
function mapValues(object, callback) {
  return Object.fromEntries(
    Object.entries(object ?? {}).map(([key, value]) => [key, callback(value)])
  )
}

/**
 * Accept both `commit(type, payload)` and `commit({ type, ...payload })`.
 */
function normalizeType(type, payload) {
  if (type !== null && typeof type === 'object' && type.type) {
    return { type: type.type, payload: type }
  }

  return { type, payload }
}

/**
 * Split `posts/getFilter` into its namespace and name.
 *
 * @returns {[string, string]}
 */
function splitType(type) {
  const index = String(type).lastIndexOf('/')

  return index === -1
    ? ['', String(type)]
    : [type.slice(0, index), type.slice(index + 1)]
}

/**
 * @param {string|string[]} path
 * @returns {string}
 */
function normalizePath(path) {
  return Array.isArray(path) ? path.join('/') : String(path)
}

/**
 * @param {string} path
 * @returns {string}
 */
function parentPath(path) {
  const index = path.lastIndexOf('/')

  return index === -1 ? '' : path.slice(0, index)
}

/**
 * Provide the store as `Nova.store`, `$store` and for Vuex's `useStore()`.
 *
 * Nova passes `Nova.store` to each booting callback, so those registered after
 * this one receive it. Components compiled with their own copy of this file
 * share the store of the first one, along with its registered modules.
 *
 * @param {object} nova
 */
export function installVuexCompatStore(nova) {
  nova.booting(app => {
    if (nova.store) return

    nova.store = new VuexCompatStore(nova)

    app.config.globalProperties.$store = nova.store
    app.provide('store', nova.store)
  })
}

if (typeof window !== 'undefined' && window.Nova) {
  installVuexCompatStore(window.Nova)
}
