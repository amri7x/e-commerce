import { NavLink } from "react-router"
import { useTheme } from "../ThemeProvider"

export const Header = () => {
    const {
            theme,
            toggleTheme
    } = useTheme()

    return(
        <header className="bg-app-bg flex justify-between mt-1 mx-1 py-2 px-3 rounded-md">
            <div>
                <h1>MORA</h1>
                <button
                    className=""
                    onClick={toggleTheme}
                >
                    {theme === 'dark' ? "DARK" : "LIGHT"} Mode
                </button>
            </div>
            <nav className="flex justify-around gap-3 my-auto">
                <NavLink
                    to={{
                        pathname: "."
                    }}
                >
                    Home
                </NavLink>
                <NavLink
                    to={{
                        pathname: "/products"
                    }}
                >
                    Products
                </NavLink>
            </nav>
        </header>
    )
}