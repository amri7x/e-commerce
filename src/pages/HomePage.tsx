import { useTheme } from "../context/ThemeProvider"

export const HomePage = () => {
    const {theme, setThemePreference, resolvedTheme} = useTheme()
    console.log(theme)
    console.log(resolvedTheme)
    setThemePreference("system")
    console.log(window.matchMedia("(prefers-color-scheme: dark)"))
    return(
        <div className="w-200">
            <p className="text-foreground">Its Home Page</p>
        </div>
    )
}