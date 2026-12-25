import assert from 'node:assert/strict'
import { afterEach, beforeEach, describe, mock, test } from 'node:test'
import { createPinia, defineStore } from 'pinia'
import { computed, createApp, nextTick } from 'vue'
import {
  createNamespacedHelpers,
  mapActions,
  mapGetters,
  mapMutations,
  mapState,
  useStore,
} from 'vuex'
import { installVuexCompatStore } from '../../mix/vuex.js'

/** The parts of Nova 6 the store reads, with stores shaped like Nova's. */
function createNova() {
  const pinia = createPinia()
  const filterStores = {}

  const useNovaStore = defineStore('nova', {
    state: () => ({
      baseUri: '/nova',
      currentUser: null,
      canLeaveModal: true,
    }),
    actions: {
      allowLeavingModal() {
        this.canLeaveModal = true
      },
      preventLeavingModal() {
        this.canLeaveModal = false
      },
    },
  })

  const useNotificationsStore = defineStore('nova.notifications', {
    state: () => ({ notifications: [], notificationsShown: false }),
    actions: {
      toggleNotifications() {
        this.notificationsShown = !this.notificationsShown
      },
    },
  })

  return {
    pinia,
    store: undefined,
    callbacks: [],
    booting(callback) {
      this.callbacks.push(callback)
    },
    boot() {
      const app = createApp({})
      this.callbacks.forEach(callback => callback(app, this.store))

      return app
    },
    config: key => ({ resources: [{ uriKey: 'books' }] })[key],
    useNovaStore: () => useNovaStore(pinia),
    useNotificationsStore: () => useNotificationsStore(pinia),
    useFilterStore: name =>
      (filterStores[name] ??= defineStore(`nova.filters.${name}`, {
        state: () => ({ filters: [] }),
        getters: {
          getFilter: state => key => state.filters.find(f => f.class === key),
        },
        actions: {
          storeFilters(filters) {
            this.filters = filters
          },
          updateFilterState({ filterClass, value }) {
            this.getFilter(filterClass).currentValue = value
          },
        },
      }))(pinia),
  }
}

let app
let nova
let store

beforeEach(() => {
  mock.method(console, 'warn', () => {})
  mock.method(console, 'error', () => {})

  nova = createNova()
  installVuexCompatStore(nova)
  app = nova.boot()
  store = nova.store
})

afterEach(() => mock.restoreAll())

/** Call a Vuex map helper the way a component would, with `this.$store`. */
const call = (mapped, name, ...args) =>
  mapped[name].apply({ $store: store }, args)

const counter = () => ({
  namespaced: true,
  state: () => ({ count: 1 }),
  getters: {
    double: state => state.count * 2,
    withUser: (state, getters, rootState, rootGetters) =>
      `${getters.double}:${rootGetters.currentUser?.id}`,
  },
  mutations: {
    increment(state, amount = 1) {
      state.count += amount
    },
  },
  actions: {
    async incrementLater({ commit, state }, amount) {
      commit('increment', amount)

      return state.count
    },
  },
})

describe('installing', () => {
  test('provides the store to the app and later booting callbacks', () => {
    const nova = createNova()
    let received

    installVuexCompatStore(nova)
    nova.booting((app, store) => (received = store))
    const app = nova.boot()

    assert.ok(nova.store)
    assert.equal(received, nova.store)
    assert.equal(app.config.globalProperties.$store, nova.store)
    assert.equal(
      app.runWithContext(() => useStore()),
      nova.store
    )
  })

  test('components share the first store', () => {
    installVuexCompatStore(nova)
    nova.boot()

    assert.equal(nova.store, store)
  })

  test("keeps Nova 5's own store", () => {
    const nova = createNova()
    const vuex = (nova.store = { getters: {} })

    installVuexCompatStore(nova)
    const app = nova.boot()

    assert.equal(nova.store, vuex)
    assert.equal(app.config.globalProperties.$store, undefined)
  })
})

describe("Nova's stores", () => {
  test('getters, state, mutations and actions', async () => {
    const user = computed(() => store.getters.currentUser)

    assert.equal(user.value, null)
    nova.useNovaStore().currentUser = { id: 1 }
    assert.deepEqual(user.value, { id: 1 })

    store.commit({ type: 'preventLeavingModal' })
    assert.equal(store.state.canLeaveModal, false)

    await store.dispatch('allowLeavingModal')
    assert.equal(store.getters.canLeaveModal, true)

    store.state.baseUri = '/admin'
    assert.equal(nova.useNovaStore().baseUri, '/admin')
  })

  test('notifications', () => {
    store.commit('nova/toggleNotifications')

    assert.equal(store.getters['nova/notificationsShown'], true)
    assert.equal(store.state.nova.notifications.notificationsShown, true)
  })

  test('filters', () => {
    for (const name of ['books', 'books:giftBooks']) {
      nova.useFilterStore(name).storeFilters([{ class: 'Status' }])
      store.commit(`${name}/updateFilterState`, {
        filterClass: 'Status',
        value: 'draft',
      })

      assert.equal(
        store.getters[`${name}/getFilter`]('Status').currentValue,
        'draft'
      )
      assert.equal(store.state[name].filters[0].currentValue, 'draft')
    }

    assert.equal(store.hasModule('books'), true)
    assert.equal(store.hasModule('posts'), false)
    assert.equal(store.getters['posts/getFilter'], undefined)
    assert.equal(store.state.posts, undefined)
  })

  test('reports unknown names, and warns once that it is deprecated', async () => {
    store.commit('missing')
    await store.dispatch('missing')

    assert.equal(console.error.mock.callCount(), 2)
    assert.equal(console.warn.mock.callCount(), 1)
  })
})

test('Vuex helpers', async () => {
  nova.useNovaStore().currentUser = { id: 3 }
  nova.useFilterStore('books').storeFilters([{ class: 'Status' }])

  const { mapState: mapNovaState } = createNamespacedHelpers('nova')

  assert.deepEqual(call(mapGetters(['currentUser']), 'currentUser'), { id: 3 })
  assert.equal(call(mapState(['baseUri']), 'baseUri'), '/nova')
  assert.equal(
    call(mapNovaState(['notifications']), 'notifications').notificationsShown,
    false
  )

  call(mapMutations(['preventLeavingModal']), 'preventLeavingModal')
  assert.equal(nova.useNovaStore().canLeaveModal, false)
  await call(mapActions(['allowLeavingModal']), 'allowLeavingModal')
  assert.equal(nova.useNovaStore().canLeaveModal, true)

  assert.equal(call(mapState('books', ['filters']), 'filters').length, 1)
  assert.equal(
    call(mapGetters('books', ['getFilter']), 'getFilter')('Status').class,
    'Status'
  )
})

describe('registered modules', () => {
  test('state, getters, mutations and actions', async () => {
    store.registerModule('counter', counter())
    nova.useNovaStore().currentUser = { id: 4 }

    assert.equal(store.state.counter.count, 1)
    assert.equal(store.getters['counter/withUser'], '2:4')

    store.commit('counter/increment', 2)

    assert.equal(await store.dispatch('counter/incrementLater', 1), 4)
    assert.equal(store.getters['counter/double'], 8)
  })

  test('nested modules follow Vuex namespacing', () => {
    store.registerModule('tool', {
      namespaced: true,
      modules: {
        settings: {
          state: () => ({ open: false }),
          getters: { open: state => state.open },
          mutations: { open: state => void (state.open = true) },
        },
        counter: counter(),
      },
    })
    store.commit('tool/open')

    assert.equal(store.getters['tool/open'], true)
    assert.equal(store.state.tool.settings.open, true)
    assert.equal(store.getters['tool/counter/double'], 2)
  })

  test('can be watched and unregistered', async () => {
    const seen = []

    store.registerModule('counter', counter())
    store.watch(
      state => state.counter?.count,
      count => seen.push(count)
    )
    store.commit('counter/increment')
    await nextTick()

    assert.deepEqual(seen, [2])

    store.unregisterModule('counter')

    assert.equal(store.hasModule('counter'), false)
    assert.equal(store.getters['counter/double'], undefined)
  })
})
