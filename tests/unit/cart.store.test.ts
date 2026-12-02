import {
  beforeEach,
  describe,
  expect,
  it,
} from 'vitest'

import {
  createPinia,
  setActivePinia,
} from 'pinia'

import { useCartStore } from '../../stores/cart'

describe('Cart Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('添加商品', () => {
    const cart = useCartStore()

    cart.addItem(1)

    expect(cart.items).toEqual([
      { productId: 1, quantity: 1 },
    ])

    expect(cart.itemCount).toBe(1)
  })

  it('重复添加同一商品时合并数量', () => {
    const cart = useCartStore()

    cart.addItem(1)
    cart.addItem(1, 2)

    expect(cart.items).toHaveLength(1)
    expect(cart.itemCount).toBe(3)
  })

  it('不允许超出数量上限', () => {
    const cart = useCartStore()

    cart.addItem(1, 99)

    expect(() => {
      cart.addItem(1)
    }).toThrow()

    expect(cart.itemCount).toBe(99)
  })

  it('数量为 0 时移除商品', () => {
    const cart = useCartStore()

    cart.addItem(1, 2)
    cart.setQuantity(1, 0)

    expect(cart.isEmpty).toBe(true)
  })

  it('清空购物车', () => {
    const cart = useCartStore()

    cart.addItem(1)
    cart.addItem(2)

    cart.clearCart()

    expect(cart.items).toEqual([])
    expect(cart.itemCount).toBe(0)
  })

  it('不同 Pinia 实例具有独立状态', () => {
    const piniaA = createPinia()
    const piniaB = createPinia()

    const cartA = useCartStore(piniaA)
    const cartB = useCartStore(piniaB)

    cartA.addItem(1)

    expect(cartA.itemCount).toBe(1)
    expect(cartB.itemCount).toBe(0)
  })
})