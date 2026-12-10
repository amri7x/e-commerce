import {
    type DetailProduct,
} from "../schema/productsSchema"

type ProductFilterOption = {
    category?: string
    brand?: string
}

export const getUniqueCategories = (
    products: DetailProduct[]
): string[] => [...new Set(products.map(product => product.category))]

export const getUniqueBrands = (
    products: DetailProduct[]
): string[] => [...new Set(products
    .map(product => product.brand))]
    .filter((brands): brands is string => 
        typeof brands === "string" &&
        brands.trim() !== ""
    )

export const filterProducts = (
    products: DetailProduct[],
    { category } : ProductFilterOption
): DetailProduct[] => {
    if(category === ""){
        return products
    }

    return products.filter(product => product.category === category)
}

export const updateCategoryFilter = (
    products: DetailProduct[],
    prev: URLSearchParams,
    category: string
): URLSearchParams => {
    const next = new URLSearchParams(prev)
    next.set("category", category)

    if(category){
        next.set("category", category)
    } else {
        next.delete("category")
    }

    const productsByCategory = filterProducts(
        products,
        { category }
    )

    const availableBrands = getUniqueBrands(productsByCategory)

    const selectedBrand = prev.get("brand")

    if(selectedBrand && !availableBrands.includes(selectedBrand)){
        next.delete("brand")
    }
    
    return next
}