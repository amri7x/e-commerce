import { Outlet } from "react-router"
import { Header } from "./Header"
import { Footer } from "./Footer"
import { Filter } from "./Filter"

export const RootLayout = () => {
    return(
        <div className="">
            <Header />

            <main className="flex justify-between">
                <Filter />
                <Outlet />
            </main>
            
            <Footer />
        </div>
    )
}