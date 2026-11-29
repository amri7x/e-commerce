import {
    createContext,
    useContext,
    useState,
    useEffect,
    type ReactNode
} from "react"

type Theme = "dark" | "light"
type ThemePreference = Theme | "system"

type ThemeContextProviderValue = {
    theme: Theme
    themePreference: ThemePreference
    setThemePreference: (preference: ThemePreference) => void
    toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextProviderValue | null>(null)

const getSystemTheme = (): Theme => {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
}

const getSavedPreference = (): ThemePreference => {
    const saved = localStorage.getItem("theme-preference")

    if (saved === "dark" || saved === "light") {
        return saved
    }

    return "system"
}

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
    const [themePreference, setThemePreference] =
        useState<ThemePreference>(getSavedPreference)

    const [systemTheme, setSystemTheme] = useState<Theme>(getSystemTheme)

    // Listen to OS theme changes
    useEffect(() => {
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")

        const handleChange = (event: MediaQueryListEvent) => {
            setSystemTheme(event.matches ? "dark" : "light")
        }

        mediaQuery.addEventListener("change", handleChange)

        return () => {
            mediaQuery.removeEventListener("change", handleChange)
        }
    }, [])

    // Determine the effective theme
    const theme: Theme =
        themePreference === "system"
            ? systemTheme
            : themePreference

    // Apply theme to HTML document
    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark")
    }, [theme])

    // Save user preference
    useEffect(() => {
        localStorage.setItem("theme-preference", themePreference)
    }, [themePreference])

    const toggleTheme = () => {
        setThemePreference(theme === "dark" ? "light" : "dark")
    }

    return (
        <ThemeContext.Provider
            value={{
                theme,
                themePreference,
                setThemePreference,
                toggleTheme
            }}
        >
            {children}
        </ThemeContext.Provider>
    )
}

export const useTheme = () => {
    const context = useContext(ThemeContext)

    if (!context) {
        throw new Error("useTheme must be put inside ThemeProvider")
    }

    return context
}
