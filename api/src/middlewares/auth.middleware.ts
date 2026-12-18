import type { NextFunction, Request, Response } from "express";
import { authService } from "../services/auth.service.js";
import { UnauthorizedError } from "../utils/app-error.js";

export const requireAdmin = (req: Request, _res: Response, next: NextFunction): void => {
  const [scheme, token] = req.headers.authorization?.split(" ") ?? [];

  if (scheme !== "Bearer" || !token) {
    throw new UnauthorizedError("Faça login para acessar o painel");
  }

  authService.verify(token);
  next();
};
