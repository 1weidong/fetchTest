import {
  describe,
  expect,
  it,
  vi,
  afterEach,
} from 'vitest'

import {
  parseCartDraft,
} from '../../utils/cart-draft'

describe('Cart Draft', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('恢复合法购物车草稿', () => {
    const raw = JSON.stringify({
      savedAt: Date.now(),
      items: [
        { productId: 1, quantity: 2 },
      ],
    })

    expect(parseCartDraft(raw)?.items).toEqual([
      { productId: 1, quantity: 2 },
    ])
  })

  it('拒绝非法 JSON', () => {
    expect(parseCartDraft('{invalid')).toBeNull()
  })

  it('拒绝负数量', () => {
    const raw = JSON.stringify({
      savedAt: Date.now(),
      items: [
        { productId: 1, quantity: -1 },
      ],
    })

    expect(parseCartDraft(raw)).toBeNull()
  })

  it('拒绝重复商品', () => {
    const raw = JSON.stringify({
      savedAt: Date.now(),
      items: [
        { productId: 1, quantity: 1 },
        { productId: 1, quantity: 2 },
      ],
    })

    expect(parseCartDraft(raw)).toBeNull()
  })

  it('七天前以外的草稿已过期', () => {
    vi.useFakeTimers()
    vi.setSystemTime(
      new Date('2026-12-01T12:00:00Z'),
    )

    const raw = JSON.stringify({
      savedAt:
        Date.now() - 8 * 24 * 60 * 60 * 1000,

      items: [
        { productId: 1, quantity: 1 },
      ],
    })

    expect(parseCartDraft(raw)).toBeNull()
  })
})