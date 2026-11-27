import { describe, expect, it } from "vitest"

import {
  ProductSchema,
  ProductListParamsSchema,
} from "../../services/product/product.schema"

describe("ProductSchema", () => {
  const product = {
    id: 1,
    name: "T-Shirt",
    price: 99,
    description: "Cotton T-Shirt",
    stock: 10,
  }

  it("接受正确的商品数据", () => {
    const result = ProductSchema.safeParse(product)

    expect(result.success).toBe(true)
  })

  it("拒绝错误的价格类型", () => {
    const result = ProductSchema.safeParse({
      ...product,
      price: "99",
    })

    expect(result.success).toBe(false)
  })

  it("拒绝负库存", () => {
    const result = ProductSchema.safeParse({
      ...product,
      stock: -1,
    })

    expect(result.success).toBe(false)
  })
})

describe("ProductListParamsSchema", () => {
  it("接受正常分页", () => {
    expect(
      ProductListParamsSchema.safeParse({
        page: 1,
        pageSize: 10,
      }).success,
    ).toBe(true)
  })

  it("拒绝超大 pageSize", () => {
    expect(
      ProductListParamsSchema.safeParse({
        page: 1,
        pageSize: 1000,
      }).success,
    ).toBe(false)
  })
})
