import {
    type DetailProduct,
} from "../schema/productsSchema"

export const getUniqueCategories = (
    products: DetailProduct[]
): string[] => [...new Set(products.map(product => product.category))]

export const filterProducts = (
    products: DetailProduct[],
    category: string
): DetailProduct[] => {
    if(category === ""){
        return products
    }

    return products.filter(product => product.category === category)
}