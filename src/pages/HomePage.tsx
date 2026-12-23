import { useTheme } from "../context/ThemeProvider"

export const HomePage = () => {
    // const {theme, setThemePreference, resolvedTheme} = useTheme()
    // console.log(theme)
    // console.log(resolvedTheme)
    // setThemePreference("system")
    // console.log(window.matchMedia("(prefers-color-scheme: dark)"))

    
    // return(
    //     <div className="min-w-50">
    //         <p className="text-foreground">This is Home Page</p>
    //     </div>
    // )
    
    
    // Error Testing => comment the return first before testing

    // check error yang dilempar bertipe string
    // throw "error string"

    // check error yang dilempar bertipe objek error
    // throw new Error("Error of Object Error")

    // check error bertipe response
    const response = new Response("Data tidak ditemukan", {
        status: 404,
        statusText: "Not found"
    })
    const errorObj = new Error("Error of Object Error")
    const errorStr = "Error String"

    throw errorObj
}