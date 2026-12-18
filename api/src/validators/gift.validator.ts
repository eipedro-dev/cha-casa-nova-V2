import { z } from "zod";

/** Campo opcional de formulário: string vazia vira `null`. */
const optionalText = <T extends z.ZodType>(schema: T) =>
  z.preprocess(
    (value) => (typeof value === "string" && value.trim() === "" ? null : value),
    schema.nullable().default(null),
  );

const httpUrl = z.url({
  protocol: /^https?$/,
  error: "Informe uma URL válida começando com http:// ou https://",
});

/** Aceita URL http(s) ou caminho local servido pelo front (ex.: /images/cafeteira.svg). */
const imageSource = z
  .string()
  .trim()
  .max(2048)
  .refine((value) => /^https?:\/\//i.test(value) || /^\/[^/]/.test(value), {
    error: "Informe uma URL http(s) ou um caminho começando com /",
  });

export const giftIdParamSchema = z.object({
  id: z.uuid({ error: "Identificador de presente inválido" }),
});

export const giftInputSchema = z.object({
  name: z.string().trim().min(2, "Informe o nome do presente").max(80),
  description: z.string().trim().max(300).default(""),
  price: z.coerce
    .number({ error: "Informe um preço válido" })
    .positive("O preço precisa ser maior que zero")
    .max(99_999_999.99)
    .transform((value) => Math.round(value * 100) / 100),
  imageUrl: optionalText(imageSource),
  purchaseUrl: optionalText(httpUrl.max(2048)),
});

export const reserveGiftSchema = z.object({
  name: z
    .string({ error: "Informe seu nome" })
    .trim()
    .min(2, "Informe seu nome")
    .max(60, "Nome muito longo"),
});

export type GiftInput = z.infer<typeof giftInputSchema>;
export type ReserveGiftInput = z.infer<typeof reserveGiftSchema>;
