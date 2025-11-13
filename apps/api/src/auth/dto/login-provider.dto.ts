import { z } from "zod";

export const LoginProviderSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export type LoginProviderDto = z.infer<typeof LoginProviderSchema>;
