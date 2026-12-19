import {
    createContext,
    type ReactNode,
    useState,
    useEffect,
    useContext
} from "react"

type ThemePreference = "system" | "light" | "dark"

type ResolvedTheme = "light" | "dark"

type ThemeContextValue = {
    theme: ThemePreference
    resolvedTheme: ResolvedTheme
    setThemePreference: (theme: ThemePreference) => void
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

const STORAGE_KEY = "mora-theme"

const getInitialTheme = (): ThemePreference => {
    const savedTheme = localStorage.getItem(STORAGE_KEY)

    if(savedTheme === "light" || savedTheme === "dark"){
        return savedTheme
    }

    return "system"
}

const getSystemTheme = (): ResolvedTheme => {
    if(typeof window === "undefined") return "light"

    const resultSystemTheme = window.matchMedia("(prefers-color-scheme: dark)")

    return resultSystemTheme.matches ? "dark" : "light"
}

export const ThemeProvider = ({
    children
}: {
    children : ReactNode
}) => {
    const [theme, setTheme] = useState<ThemePreference>(getInitialTheme)
    const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(getSystemTheme)

    const resolvedTheme =
    theme === "system" ? systemTheme : theme

    useEffect(()=>{
        const root = document.documentElement

        if(theme === "system"){
            root.removeAttribute("data-theme")
        } else {
            root.dataset.theme = theme
        }

    },[theme])

    useEffect(() => {
        if (theme !== "system") return

        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")

        const handleChange = (e: MediaQueryListEvent) => {
            setSystemTheme(e.matches ? "dark" : "light")
        }

        setSystemTheme(mediaQuery.matches ? "dark" : "light")

        mediaQuery.addEventListener("change", handleChange)

        return () => mediaQuery.removeEventListener("change", handleChange)

    }, [theme])

    const setThemePreference = (nextTheme: ThemePreference) => {
        setTheme(nextTheme)

        try {
            if(nextTheme === "system"){
                localStorage.removeItem(STORAGE_KEY)
            } else {
                localStorage.setItem(STORAGE_KEY, nextTheme)
            }
        } catch {

        }
    }

    return(
            <ThemeContext.Provider value={{theme, resolvedTheme, setThemePreference}}>
            {children}
            </ThemeContext.Provider>
    )
}

export const useTheme = () => {
    const context = useContext(ThemeContext)

    if(context === undefined){
        throw new Error("useTheme should be used inside ThemeProvider")
    }

    return context
}