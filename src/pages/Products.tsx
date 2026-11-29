import { useLoaderData, NavLink } from "react-router"
import { listProductsLoader } from "../schema/productsSchema"

export const Products = () => {
    const products = useLoaderData<typeof listProductsLoader>()
    console.log(products)

    return(
        <main>
            {
                products.length === 0
                ? <p>Loading data</p>
                :
                products.map(product =>
                    <NavLink
                        to={{
                            pathname: `${product.id}`
                        }}
                        key={product.id}
                    >
                        <img src={product.images[0]} />
                    </NavLink>
                )
            }
        </main>
    )
}