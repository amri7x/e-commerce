import { type LoaderFunctionArgs } from "react-router"
import {
    type DetailProduct,
    listProductsSchema
} from "../schema/productsSchema"

//API URL
const API_URL = "https://dummyjson.com/products"

//create variable catch error
const invalidApiData = () => 
    new Response('Invalid API data', {
        status: 502,
        statusText: 'Bad Gateway'
    })

//create variable response
const invalidResponse = (
    response: Response
) =>
    new Response("Fetching failed", {
        status: response.status,
        statusText: response.statusText
    })

//create variable readJson(response)
const readJson = (
    response: Response
): Promise<unknown> => response.json()

//create loaderData listProductsLoader({request})
export const listProductsLoader = async ({
    request
}: LoaderFunctionArgs ): Promise<DetailProduct[]> => {
    //fetching API server
    const response = await fetch(`${API_URL}?limit=0`,{
        signal: request.signal
    })

    //http status check
    if(!response.ok){
        throw invalidResponse(response)
    }

    //zod runtime validation, listProductsSchema(listProducts)
    const result = listProductsSchema.safeParse(
        await readJson(response)
    )

    //result checking
    if(!result.success){
        throw invalidApiData()
    }

    return result.data.products
}