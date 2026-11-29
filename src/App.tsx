import { createBrowserRouter, RouterProvider } from "react-router"
import { Layout } from "./components/Layout"
import { listProductsLoader } from "./loaders/productsLoader"

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                index: true,
                lazy: async () => {
                    const { Home } = await import("./pages/Home")
                    return { Component: Home }
                }
            },
            {
                path: "/products",
                loader: listProductsLoader,
                lazy: async () => {
                    const { Products } = await import("./pages/Products")
                    return { Component: Products }
                }
            }
        ]
    }
])

export const App = () => <RouterProvider router={router} />