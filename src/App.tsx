import { useTheme } from "./context/ThemeProvider"

export const App = () => {
    const {theme, setThemePreference, resolvedTheme} = useTheme()
    console.log(theme)
    console.log(resolvedTheme)
    setThemePreference("dark")
    console.log(window.matchMedia("(prefers-color-scheme: dark)"))
    return(
        <></>
    )
}