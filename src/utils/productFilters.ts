import {
    type DetailProduct,
} from "../schema/productsSchema"

export const getUniqueCategories = (
    products: DetailProduct[]
): string[] => [...new Set(products.map(product => product.category))]

export const getUniqueBrands = (
    products: DetailProduct[]
): string[] => [...new Set(products
    .map(product => product.brand))]
    .filter((brands): brands is string => 
        typeof brands === "string" &&
        // brands !== undefined && //ini tidak perlu kerna undefined bukan string
        brands.trim() !== ""
    )

export const filterProducts = (
    products: DetailProduct[],
    category: string
): DetailProduct[] => {
    if(category === ""){
        return products
    }

    return products.filter(product => product.category === category)
}