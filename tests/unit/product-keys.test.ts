import { describe, expect, it } from 'vitest'

import {
  productQueryKeys,
  productDataKeys,
} from '~/services/product/product.keys'

describe('Product Query Keys', () => {
  it('生成商品业务 Key', () => {
    expect(
      productQueryKeys.detail(1),
    ).toBe('products:detail:1')
  })

  it('生成带 API 域名前缀的 Key', () => {
    expect(
      productDataKeys.detail(1),
    ).toBe('api:catalog:products:detail:1')
  })

  it('不同商品对应不同 Key', () => {
    expect(
      productDataKeys.detail(1),
    ).not.toBe(productDataKeys.detail(2))
  })

  it('不同页码对应不同 Key', () => {
    const filters = {
      page: 1,
      pageSize: 10,
      q: '',
      sort: 'default' as const,
    }

    expect(
      productDataKeys.list(filters),
    ).not.toBe(
      productDataKeys.list({
        ...filters,
        page: 2,
      }),
    )
  })
})