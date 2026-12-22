import { z } from "zod"

const envSchema = z.object({
    PORT : z.string().optional(),
})

function createEnv( env : NodeJS.ProcessEnv){
    const safeParserResult = envSchema.safeParse(env);
    if(!safeParserResult.success) throw new Error(safeParserResult.error.message);
    return safeParserResult.data;
}

export const env = createEnv(process.env)