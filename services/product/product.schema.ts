import { z } from 'zod'

// 商品响应
export const ProductSchema = z.object({
  id: z.number().int().positive(),
  name: z.string(),
  price: z.number().nonnegative(),
  description: z.string(),
  stock: z.number().int().nonnegative(),
})

// 商品列表响应
export const ProductListSchema = z.object({
  list: z.array(ProductSchema),
  total: z.number().int().nonnegative(),
  page: z.number().int().positive(),
  pageSize: z.number().int().positive(),
})

// 商品列表请求参数
export const ProductListParamsSchema = z.object({
  page: z.number().int().positive(),
  pageSize: z.number().int().min(1).max(100),
})

// 登记商品关注请求
export const ProductInterestSchema = z.object({
  productId: z.number().int().positive(),
})

// 登记结果
export const ProductInterestResponseSchema = z.object({
  success: z.literal(true),
  productId: z.number().int().positive(),
  message: z.string(),
})