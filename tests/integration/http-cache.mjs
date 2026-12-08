import test from 'node:test'
import assert from 'node:assert/strict'
import fetch from 'node-fetch'

const baseURL = 'http://127.0.0.1:1000'

function request(path, options = {}) {
  return fetch(
    `${baseURL}${path}`,
    options,
  )
}

test('商品详情支持 ETag 协商缓存', async () => {
  const first = await request(
    '/api/products/1',
  )

  assert.equal(first.status, 200)

  const etag = first.headers.get('etag')

  assert.ok(etag)

  const product = await first.json()

  assert.equal(product.id, 1)

  const second = await request(
    '/api/products/1',
    {
      headers: {
        'If-None-Match': etag,
      },
    },
  )

  assert.equal(second.status, 304)

  assert.equal(await second.text(), '')
})

test('不同币种返回各自的商品价格', async () => {
  const [usdResponse, cnyResponse] =
    await Promise.all([
      request(
        '/api/pricing/products/1?currency=USD',
      ),

      request(
        '/api/pricing/products/1?currency=CNY',
      ),
    ])

  assert.equal(usdResponse.status, 200)
  assert.equal(cnyResponse.status, 200)

  const [usd, cny] = await Promise.all([
    usdResponse.json(),
    cnyResponse.json(),
  ])

  assert.equal(usd.productId, 1)
  assert.equal(cny.productId, 1)

  assert.equal(usd.currency, 'USD')
  assert.equal(cny.currency, 'CNY')

  assert.equal(usd.amountMinor, 1900)
  assert.equal(cny.amountMinor, 13900)

  assert.match(
    usdResponse.headers.get('cache-control') ?? '',
    /no-store/i,
  )
})

test('拒绝非法币种参数', async () => {
  const response = await request(
    '/api/pricing/products/1?currency=ABC',
  )

  assert.equal(response.status, 400)
})

test('用户资料必须通过 Session 验证', async () => {
  const guestBefore = await request(
    '/api/auth/me',
  )

  assert.equal(guestBefore.status, 401)

  const authenticated = await request(
    '/api/auth/me',
    {
      headers: {
        Cookie: 'demo-token=demo-session',
      },
    },
  )

  assert.equal(authenticated.status, 200)

  const cacheControl =
    authenticated.headers.get('cache-control')
    ?? ''

  assert.match(cacheControl, /private/i)
  assert.match(cacheControl, /no-store/i)

  const user = await authenticated.json()

  assert.ok(user.id != null)

  // 再次使用游客身份访问相同 URL
  const guestAfter = await request(
    '/api/auth/me',
  )

  assert.equal(guestAfter.status, 401)
})

test('商品详情包含服务端渲染的商品标题', async () => {
  const response = await request(
    '/products/1',
  )

  assert.equal(response.status, 200)

  const html = await response.text()

  assert.match(
    html,
    /<h1\b[^>]*data-testid="product-title"/,
  )
})