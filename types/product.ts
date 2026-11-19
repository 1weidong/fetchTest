export interface Product {
    id: number
    name: string
    price: number
    description: string
    stock: number
}

export interface ProductListResponse {
    list: Product[]
    total: number
    page: number
    pageSize: number
}