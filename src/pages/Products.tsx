import { 
    useLoaderData,
    useSearchParams
} from "react-router"
import { listProductsLoader } from "../loaders/productsLoader"
import { ProductCard } from "../components/ProductCard"
import { 
    getUniqueCategories,
    updateCategoryFilter,
    filterProducts
} from "../utils/productFilters.ts"

import {
    ProductFilters
} from "../components/ProductFilters"

export const Products = () => {
    const products = useLoaderData<typeof listProductsLoader>()
    const [searchParams, setSearchParams] = useSearchParams()
    
    const selectedCategory = searchParams.get('category') ?? ""
    const selectedBrand = searchParams.get('brand') ?? ""

    const categoryList = getUniqueCategories(products)

    const filteredProducts = filterProducts(products,
        {
            category:selectedCategory,
            brand:selectedBrand
        })

    const handleCategoryChange = (category: string) => 
        setSearchParams(updateCategoryFilter(products, searchParams, category))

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