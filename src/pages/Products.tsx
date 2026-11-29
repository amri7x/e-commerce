import { useLoaderData } from "react-router"
import { listProductsLoader } from "../loaders/productsLoader"
import { ProductCard } from "../components/ProductCard"

export const Products = () => {
    const products = useLoaderData<typeof listProductsLoader>()

    return(
        <main className="mx-3">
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