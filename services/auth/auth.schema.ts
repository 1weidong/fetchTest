import { z } from 'zod'

export const CurrentUserSchema = z.object({
    id: z.string(),
    email: z.email(),
    displayName: z.string(),
    roles: z.array(z.string())
})

export const AuthSuccessSchema = z.object({
  success: z.literal(true),
})

export type CurrentUser = 
    z.infer<typeof CurrentUserSchema>