import { 
    useLoaderData,
    useSearchParams
} from "react-router"
import { listProductsLoader } from "../loaders/productsLoader"
import { ProductCard } from "../components/ProductCard"

export const Products = () => {
    const products = useLoaderData<typeof listProductsLoader>()
    const [searchParams] = useSearchParams()
    const selectedCategory = searchParams.get('category') ?? ""

    return(
        <main className="mx-3">
            <select
                value={selectedCategory}
                onChange={ e => (e.target.value)}
            >
                <option value="">All Categories</option>
                <option value="beauty">Beauty</option>
            </select>
            <div
                className="grid grid-cols-6 gap-3 mt-3"
            >
                {
                    products.map(product =>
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