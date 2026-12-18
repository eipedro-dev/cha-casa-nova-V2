import type { Request, Response } from "express";
import { authService } from "../services/auth.service.js";
import { loginSchema } from "../validators/auth.validator.js";

export const authController = {
  login(req: Request, res: Response) {
    const { password } = loginSchema.parse(req.body);
    res.json(authService.login(password));
  },

  /** Usado pelo front para checar se o token salvo ainda vale. */
  me(_req: Request, res: Response) {
    res.json({ role: "admin" });
  },
};
