import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { Prisma } from "../generated/prisma/client.js";
import { AppError } from "../utils/app-error.js";

export const notFoundHandler = (_req: Request, res: Response): void => {
  res.status(404).json({ message: "Rota não encontrada" });
};

export const errorHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  if (error instanceof AppError) {
    res.status(error.statusCode).json({ message: error.message });
    return;
  }

  if (error instanceof ZodError) {
    res.status(400).json({
      message: error.issues[0]?.message ?? "Dados inválidos",
      issues: error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
    return;
  }

  // Registro removido entre a leitura e a escrita (ex.: exclusão concorrente).
  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
    res.status(404).json({ message: "Presente não encontrado" });
    return;
  }

  // JSON malformado no corpo da requisição.
  if (error instanceof SyntaxError && "body" in error) {
    res.status(400).json({ message: "JSON inválido" });
    return;
  }

  console.error(error);
  res.status(500).json({ message: "Erro interno do servidor" });
};
