import test from 'node:test'

import assert from 'node:assert/strict'

const url =
  'http://127.0.0.1:1000/api/debug/http-advanced'
  + '?policy=revalidate'

function request(currency, headers = {}) {
  return fetch(url, {
    headers: {
      'X-Currency': currency,
      ...headers,
    },
  })
}

test('不同币种具有不同响应验证器', async () => {
  const usd = await request('USD')
  const cny = await request('CNY')

  assert.equal(usd.status, 200)
  assert.equal(cny.status, 200)

  const usdTag = usd.headers.get('etag')
  const cnyTag = cny.headers.get('etag')

  assert.ok(usdTag)
  assert.ok(cnyTag)

  assert.notEqual(usdTag, cnyTag)

  assert.match(
    usd.headers.get('vary') ?? '',
    /x-currency/i,
  )

  assert.equal(
    (await usd.json()).currency,
    'USD',
  )

  assert.equal(
    (await cny.json()).currency,
    'CNY',
  )
})

test('相同币种的正确 ETag 返回 304', async () => {
  const first = await request('USD')

  const etag = first.headers.get('etag')

  assert.ok(etag)

  await first.text()

  const second = await request('USD', {
    'If-None-Match': etag,
  })

  assert.equal(second.status, 304)

  assert.equal(await second.text(), '')
})

test('不同币种不能使用相同 ETag 验证', async () => {
  const usd = await request('USD')

  const etag = usd.headers.get('etag')

  assert.ok(etag)

  await usd.text()

  const cny = await request('CNY', {
    'If-None-Match': etag,
  })

  assert.equal(cny.status, 200)

  assert.equal(
    (await cny.json()).currency,
    'CNY',
  )
})

test('Last-Modified 支持时间条件请求', async () => {
  const first = await request('USD')

  const modified =
    first.headers.get('last-modified')

  assert.ok(modified)

  await first.text()

  const second = await request('USD', {
    'If-Modified-Since': modified,
  })

  assert.equal(second.status, 304)
})

test('If-None-Match 优先于时间条件', async () => {
  const first = await request('USD')

  const modified =
    first.headers.get('last-modified')

  assert.ok(modified)

  await first.text()

  const second = await request('USD', {
    'If-None-Match': 'W/"incorrect"',

    'If-Modified-Since': modified,
  })

  assert.equal(second.status, 200)

  await second.text()
})