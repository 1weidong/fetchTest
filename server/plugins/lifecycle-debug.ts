import { getRequestURL } from 'h3'

export default defineNitroPlugin((nitroApp) => {
  if (!import.meta.dev) {
    return
  }

  console.info('[Nitro] Server initialized', {
    pid: process.pid,
  })

  nitroApp.hooks.hook('request', (event) => {
    const path = getRequestURL(event).pathname

    if (
      path === '/debug/hydration'
      || path.startsWith('/api/products')
    ) {
      console.info('[Nitro] Request', {
        path,
      })
    }
  })

  nitroApp.hooks.hook('afterResponse', (event) => {
    const path = getRequestURL(event).pathname

    if (
      path === '/debug/hydration'
      || path.startsWith('/api/products')
    ) {
      console.info('[Nitro] After response', {
        path,
      })
    }
  })
})