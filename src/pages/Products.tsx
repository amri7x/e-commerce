import { 
    useLoaderData,
    useSearchParams
} from "react-router"
import { listProductsLoader } from "../loaders/productsLoader"
import { ProductCard } from "../components/ProductCard"

export const Products = () => {
    const products = useLoaderData<typeof listProductsLoader>()
    const [searchParams, setSearchParams] = useSearchParams()
    const selectedCategory = searchParams.get('category') ?? ""
    const categoryList = [...new Set(products.map(product => product.category))]
    
    const filteredProducts = products.filter(product => {
        if(!selectedCategory){
            return true
        }
        
        return product.category === selectedCategory
    })
    
    return(
        <main className="mx-3">
            <select
                value={selectedCategory}
                onChange={ e => {
                    const newCategory = e.target.value
                    const params = new URLSearchParams(searchParams)

                    if(newCategory){
                        params.set("category", newCategory)
                    } else {
                        params.delete("category")
                    }

                    setSearchParams(params)
                }
            }
            >
                <option value="">All Categories</option>
                {
                    categoryList.map(category =>
                        <option key={category} value={category}>{category}</option>
                    )
                }
            </select>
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