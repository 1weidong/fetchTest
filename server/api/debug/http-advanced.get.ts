import {
  appendResponseHeader,
  getHeader,
  getQuery,
  sendNoContent,
  setResponseHeader,
} from 'h3'

import {
  createWeakETag,
  matchesIfNoneMatch,
} from '../../utils/http-etag'

const policies = {
  fresh: 'private, max-age=30',

  revalidate: 'private, no-cache',

  swr: 'private, max-age=5, stale-while-revalidate=20',

  error: 'private, max-age=5, stale-if-error=60',

  'no-store': 'private, no-store',
} as const

const prices = {
  USD: 1900,
  CNY: 13900,
  EUR: 1800,
} as const

// 模拟资源实际最后修改时间
const lastModified = new Date(
  '2026-12-01T00:00:00Z',
)

export default defineEventHandler((event) => {
  // 默认禁止缓存错误响应
  setResponseHeader(
    event,
    'Cache-Control',
    'private, no-store',
  )

  if (!import.meta.dev) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
    })
  }

  const policy =
    getQuery(event).policy ?? 'revalidate'

  if (
    typeof policy !== 'string'
    || !Object.hasOwn(policies, policy)
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid cache policy',
    })
  }

  const currency =
    getHeader(event, 'x-currency') ?? 'USD'

  if (!Object.hasOwn(prices, currency)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid currency',
    })
  }

  const product = {
    id: 1,

    name: 'T-Shirt',

    currency,

    amountMinor:
      prices[currency as keyof typeof prices],
  }

  const body = JSON.stringify(product)

  const etag = createWeakETag(body)

  setResponseHeader(
    event,
    'Cache-Control',
    policies[policy as keyof typeof policies],
  )

  appendResponseHeader(
    event,
    'Vary',
    'X-Currency',
  )

  setResponseHeader(event, 'ETag', etag)

  setResponseHeader(
    event,
    'Last-Modified',
    lastModified.toUTCString(),
  )

  const ifNoneMatch = getHeader(
    event,
    'if-none-match',
  )

  const ifModifiedSince = getHeader(
    event,
    'if-modified-since',
  )

  let notModified = false

  // ETag 条件优先
  if (ifNoneMatch !== undefined) {
    notModified = matchesIfNoneMatch(
      ifNoneMatch,
      etag,
    )
  }
  else if (ifModifiedSince) {
    const timestamp = Date.parse(
      ifModifiedSince,
    )

    notModified =
      Number.isFinite(timestamp)
      && lastModified.getTime() <= timestamp
  }

  console.info('[HTTP Advanced Lab]', {
    policy,
    currency,
    status: notModified ? 304 : 200,
  })

  if (notModified) {
    return sendNoContent(event, 304)
  }

  setResponseHeader(
    event,
    'Content-Type',
    'application/json; charset=utf-8',
  )

  return body
})