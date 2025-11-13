import z, { email } from "zod";

export const LoginClientSchema = z.object({
    email: z.email(),
    password: z.string().min(6)
});

export type LoginClientDto = z.infer<typeof LoginClientSchema>;