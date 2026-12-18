import { createHash, timingSafeEqual } from "node:crypto";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { UnauthorizedError } from "../utils/app-error.js";

const TOKEN_TTL = "12h";
const TOKEN_ROLE = "admin";

const sha256 = (value: string): Buffer => createHash("sha256").update(value).digest();

/** Compara em tempo constante para não vazar informação pelo tempo de resposta. */
const passwordMatches = (candidate: string): boolean =>
  timingSafeEqual(sha256(candidate), sha256(env.ADMIN_PASSWORD));

export const authService = {
  login(password: string): { token: string; expiresIn: string } {
    if (!passwordMatches(password)) {
      throw new UnauthorizedError("Senha incorreta");
    }

    const token = jwt.sign({ role: TOKEN_ROLE }, env.JWT_SECRET, {
      expiresIn: TOKEN_TTL,
      subject: "admin",
    });

    return { token, expiresIn: TOKEN_TTL };
  },

  verify(token: string): void {
    try {
      const payload = jwt.verify(token, env.JWT_SECRET, { algorithms: ["HS256"] });
      if (typeof payload === "string" || payload.role !== TOKEN_ROLE) {
        throw new UnauthorizedError("Sessão inválida");
      }
    } catch {
      throw new UnauthorizedError("Sessão expirada ou inválida. Entre novamente.");
    }
  },
};
