import { z } from "zod";

const productIdSchema = z.number().int().positive()
const productTitleSchema = z.string().trim().min(1)
const productBrandSchema = z.string().trim().min(1).optional()
const productCategorySchema = z.string().trim().min(1)
const productPriceSchema = z.number().nonnegative()
const productImagesSchema = z.array(z.url()).min(1)

export const detailProductSchema = z.object({
    id: productIdSchema,
    title: productTitleSchema,
    brand: productBrandSchema,
    category: productCategorySchema,
    price: productPriceSchema,
    images: productImagesSchema
})

export const listProductsSchema = z.object({
    products: z.array(detailProductSchema)
})

export type DetailProduct = z.infer<typeof detailProductSchema>
export type ListProducts = z.infer<typeof listProductsSchema>