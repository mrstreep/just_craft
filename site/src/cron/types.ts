type KonturProduct = {
    id: string
    shopId: string
    productType: string
    priceType: string
    code: number
    name: string
    unit: string
    groupId: string
    barcodes: string[]
    taxSystem: string
    vatRate: string
    sellPricePerUnit: string
    isDiscountDisabled: boolean
    isBonusDisabled: boolean
    isTechCardExcise: boolean
}

export type KonturProductsResponse = {
    items: KonturProduct[]
}

type RestProduct = {
    productId: string
    rest: number
}

export type RestProductsResponse = {
    items: RestProduct[]
}