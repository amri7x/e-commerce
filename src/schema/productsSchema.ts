import { z } from "zod"
import type { LoaderFunctionArgs } from "react-router"

//create schema for javascript runtime validation
export const detailProductSchema = z.object({
    id: z.number().int().positive(),
    title: z.string().trim().min(1),
    brand: z.string().trim().min(1).optional(),
    category: z.string().trim().min(1),
    price: z.number().nonnegative(),
    images: z.array(z.url()).min(1)
})

export const listProductsSchema = z.object({
    products: z.array(detailProductSchema)
})

//create typescript from schema
export type DetailProduct = z.infer<typeof detailProductSchema>
export type ListProducts = z.infer<typeof listProductsSchema>

//API URL
const API_URL = "https://dummyjson.com/products"


//create variable catch error
const invalidApiData = () => 
    new Response('Invalid API data', {
        status: 502,
        statusText: 'Bad Gateway'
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
    const response = await fetch(`${API_URL}/?limit=0`,{
        signal: request.signal
    })

    //http status check
    if(!response.ok){
        throw new Response("", {
            status: response.status,
            statusText: response.statusText
        })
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