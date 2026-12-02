import { deleteCookie } from 'h3'

export default defineEventHandler((event) => {
  if (!import.meta.dev) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
    })
  }

  deleteCookie(event, 'demo-token', {
    path: '/',
  })

  return {
    success: true as const,
  }
})