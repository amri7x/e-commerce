import { useRouteError, isRouteErrorResponse } from "react-router"

export const HomePageError = () => {
    const error = useRouteError()

    console.log("Error", error)
    console.log("Is Route Response Error", isRouteErrorResponse(error))

    if(isRouteErrorResponse(error)){
        return <h1>{error.status} - {error.statusText}</h1>
    }

    if(error instanceof Response){
        return (
            <>
                <p>Ini Response error</p>
                <p>{error.status}</p>
            </>
    )
    }

    if(error instanceof Error){
        return <h1>{error.message}</h1>
    }

    if(typeof error === "string"){
        return <h1>{error.toUpperCase()}</h1>
    }

    return(
        <>
        <h1>Unkown Error</h1>
        </>
    )
}