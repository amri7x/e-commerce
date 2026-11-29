import { NavLink } from "react-router"
import { type DetailProduct } from "../schema/productsSchema"

type ProductCardProps = {
    product: DetailProduct
}

export const ProductCard = ({
    product
}: ProductCardProps) => (
        <NavLink
            className="bg-app-bg hover:bg-hover-app-bg p-2 rounded-xl"
            to={{
                pathname: `${product.id}`
            }}
        >
            <img
                src={product.images[0]}
            />
            <p>{product.title}</p>
            <p>{product.price}</p>
        </NavLink>
)