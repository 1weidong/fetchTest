import { setCookie } from 'h3'

export default defineEventHandler((event) => {
  if (!import.meta.dev) {
    throw createError({ statusCode: 404 })
  }

  setCookie(event, 'demo-token', 'demo-session', {
    httpOnly: true,
    sameSite: 'lax',
    secure: false, // 仅本地 HTTP 开发
    path: '/',
    maxAge: 60 * 60,
  })

  return { success: true }
})