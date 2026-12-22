import { z } from "zod"


export const todoValidationSchema = z.object({
    id : z.string().describe("this is id"),
    title : z.string().describe("This is a title"),
    description : z.string().optional().describe("This is a decription"),
    isCompleted : z.boolean().default(false).describe("Todo Item completed or not")
})
export type Todo = z.infer<typeof todoValidationSchema>