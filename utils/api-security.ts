import { hasAsciiControlChars } from '~/utils/string-security'

export function assertApiBaseURL(value: string): string {
  // 开发环境允许同源 Nitro API
  if (value === '/api' || value.startsWith('/api/')) {
    if (
      value.includes('?')
      || value.includes('#')
      || value.includes('\\')
      || value.includes('..')
    ) {
      throw new Error('Invalid local API baseURL')
    }

    return value.replace(/\/+$/, '')
  }

  const url = new URL(value)

  if (
    url.protocol !== 'https:'
    || url.username
    || url.password
    || url.search
    || url.hash
    || hasAsciiControlChars(value)
    || value.includes('\\')
    || url.pathname.split('/').some(s => s === '..')
  ) {
    throw new Error('Untrusted API baseURL')
  }

  return url.href.replace(/\/+$/, '')
}

export function assertApiPath(path: unknown): asserts path is string {
  if (
    typeof path !== 'string'
    || !path.startsWith('/')
    || path.startsWith('//')
    || path.includes('\\')
    || hasAsciiControlChars(path)
    || path.includes('?')
    || path.includes('#')
  ) {
    throw new Error('Invalid API path')
  }

  const segments = path.split('/').slice(1)

  for (const segment of segments) {
    let decoded: string

    try {
      decoded = decodeURIComponent(segment)
    } catch {
      throw new Error('Malformed API path')
    }

    if (
      decoded === '.'
      || decoded === '..'
      || decoded.includes('/')
      || decoded.includes('\\')
      || hasAsciiControlChars(decoded)
      || decoded.includes('%')
    ) {
      throw new Error('Unsafe API path segment')
    }
  }
}