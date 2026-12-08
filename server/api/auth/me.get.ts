import { getCookie, setResponseHeader } from 'h3'

export default defineEventHandler((event) => {
    const session = getCookie(event, 'demo-token')

    setResponseHeader(
        event,
        'Cache-Control',
        'private, no-store',
    )

    // 仅用于开发训练
    if(
        !import.meta.dev
        || session !== 'demo-session'
    ) {
        throw createError({
            statusCode: 401,
            statusMessage: 'Unauthorized'
        })
    }

    return {
        id: 'user-1001',
        email: 'demo@example.com',
        displayName: 'Demo User',
        roles: ['customer'],
    }
})