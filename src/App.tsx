import { createBrowserRouter, RouterProvider, type ShouldRevalidateFunctionArgs } from "react-router"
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
                shouldRevalidate: ({
                    currentUrl,
                    nextUrl,
                    defaultShouldRevalidate
                }: ShouldRevalidateFunctionArgs) => {
                    const samePathname = currentUrl.pathname === nextUrl.pathname

                    const getCurrentSearch = new URLSearchParams(currentUrl.searchParams)
                    const getNextSearch = new URLSearchParams(nextUrl.searchParams)

                    const diffCategory =
                        currentUrl.searchParams.get("category") !==
                        nextUrl.searchParams.get("category")

                    getCurrentSearch.delete("category")
                    getNextSearch.delete("category")

                    const onlyCategoryChange = 
                        samePathname &&
                        diffCategory &&
                        getCurrentSearch.toString() === getNextSearch.toString()
                    
                    return onlyCategoryChange ? false : defaultShouldRevalidate
                } ,
                lazy: async () => {
                    const { Products } = await import("./pages/Products")
                    return { Component: Products }
                }
            }
        ]
    }
])

export const App = () => <RouterProvider router={router} />