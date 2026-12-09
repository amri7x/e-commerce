import { 
    useLoaderData,
    useSearchParams
} from "react-router"
import { listProductsLoader } from "../loaders/productsLoader"
import { ProductCard } from "../components/ProductCard"
import { 
    getUniqueCategories,
    getUniqueBrands,
    filterProducts
} from "../utils/productFilters.ts"

import {
    ProductFilters
} from "../components/ProductFilters"

export const Products = () => {
    const products = useLoaderData<typeof listProductsLoader>()
    const [searchParams, setSearchParams] = useSearchParams()
    const selectedCategory = searchParams.get('category') ?? ""
    const categoryList = getUniqueCategories(products)
    const brandList = getUniqueBrands(products)
    const filteredProducts = filterProducts(products, selectedCategory)
    const handleCategoryChange = (category: string) => setSearchParams(prev => {
        const next = new URLSearchParams(prev)

        if(category === ""){
            next.delete("category")
        } else {
            next.set("category", category)
        }

        return next
    })

    console.log(
        [...new Set(
            products
        .map(product => product.brand)
    )]
    .filter(brand => 
        typeof brand === "string" && 
        brand !== undefined && 
        brand.trim() !== "")
)

    return(
        <main className="mx-3">
            <ProductFilters
                categories={categoryList}
                selectedCategory={selectedCategory}
                onCategoryChange={handleCategoryChange}
            />
            <div
                className="grid grid-cols-6 gap-3 mt-3"
            >
                {
                    filteredProducts.map(product =>
                        <ProductCard
                            product={product}
                            key={product.id}
                        />
                    )
                }
                
            </div>
        </main>
    )
}