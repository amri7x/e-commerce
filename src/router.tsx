import { createBrowserRouter, type RouteObject } from "react-router"
import { RootLayout } from "./component/RootLayout"
import { HomePageError } from "./pages/HomePageError"

const routes : RouteObject[] = [
    {
        path: "/",
        element: <RootLayout />,
        children: [
            {
                index: true,
                lazy: async () => {
                    const { HomePage } = await import("./pages/HomePage")
                    return { Component: HomePage }
                },
                errorElement: <HomePageError />,
            }
        ]
    }
]

export const router = createBrowserRouter(routes)