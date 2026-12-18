import { rateLimit } from "express-rate-limit";

const message = { message: "Muitas tentativas. Aguarde alguns minutos e tente novamente." };

/** Protege o login do painel contra força bruta. */
export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message,
});

/** Evita que alguém reserve a lista inteira em sequência. */
export const reserveLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message,
});
