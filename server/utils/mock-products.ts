import type { Product } from '~/types/product'

export const mockProducts: Product[] = [
  {
    id: 1,
    name: 'T-Shirt',
    price: 99,
    description: 'Basic cotton T-shirt',
    stock: 120,
  },
  {
    id: 2,
    name: 'Hoodie',
    price: 199,
    description: 'Classic hoodie',
    stock: 80,
  },
  {
    id: 3,
    name: 'Sweater',
    price: 299,
    description: 'Warm sweater',
    stock: 45,
  },
]