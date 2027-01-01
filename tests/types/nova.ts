import { lazyPage } from 'laravel-nova/util'
import { defineComponent } from 'vue'
import type { HttpResponse, Nova as NovaApp, PaletteContext } from 'laravel-nova/types'

declare const Nova: NovaApp

// Without a config, `Nova.request()` is the client. With one, it's the request.
const listed: Promise<HttpResponse> = Nova.request().get('/users', { params: { search: 'Taylor' } })
const stored: Promise<HttpResponse> = Nova.request().post('/users', { name: 'Taylor' }, { timeout: 100 })
const requested: Promise<HttpResponse> = Nova.request({ method: 'get', url: '/users' })
const called: Promise<HttpResponse> = Nova.request()('/users')

Nova.request().interceptors.response.use((response: HttpResponse) => response)

// @ts-expect-error
Nova.request().fetch('/users')

const url: string = Nova.url('/resources/users')
const urlWithQuery: string = Nova.url('/resources/users', { page: 2 })

Nova.addShortcut('ctrl+k', event => event.preventDefault())
Nova.addShortcut(['ctrl+k', 'command+k'], (event, combo) => combo.toUpperCase())
Nova.disableShortcut(['ctrl+k', 'command+k'])

const unregister: () => void = Nova.paletteCommand({
  key: 'acme:sync',
  label: 'Sync',
  when: ({ component, resourceName }) => component === 'Nova.Detail' && resourceName === 'invoices',
  run: async ({ resourceId, selectedResources }: PaletteContext) => [resourceId, selectedResources.length],
})

Nova.paletteCommands([{ key: 'acme:docs', label: 'Docs', url: ({ lens }) => lens && `/docs/${lens}` }])

// @ts-expect-error
Nova.paletteCommand({ key: 'acme:unnamed' })

// There's no user for a guest, and no filter before the filters are loaded...
const userId: string | number | undefined = Nova.useNovaStore().currentUser?.id

// @ts-expect-error
Nova.useNovaStore().currentUser.id
// @ts-expect-error
Nova.useFilterStore('users').getFilter('status').currentValue

const Page = defineComponent({ props: ['title'] })

Nova.booting(app => app.component('acme-page', Page))
Nova.booted((app, store) => [app.version, store])
Nova.inertia('Acme', Page)
Nova.inertia('AcmeLater', lazyPage(async () => Page))
Nova.slot('header.start', Page, { priority: 10 })
Nova.extendPage('Nova.Detail', page => page ?? Page)

// @ts-expect-error
Nova.booting(app => app.unknown())
// @ts-expect-error
Nova.inertia('Acme', 1)
// @ts-expect-error
Nova.slot('header.start', 1)

export { called, listed, requested, stored, unregister, url, urlWithQuery, userId }
