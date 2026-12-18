import { z } from "zod";

export const loginSchema = z.object({
  password: z.string({ error: "Informe a senha" }).min(1, "Informe a senha").max(200),
});

export type LoginInput = z.infer<typeof loginSchema>;
