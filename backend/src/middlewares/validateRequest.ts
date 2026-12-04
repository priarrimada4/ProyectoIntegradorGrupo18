//valida automáticamente el contenido de req.body usando un esquema de Zod.
import type { RequestHandler } from "express";
import { z } from "zod";

export function validateRequest(
  schema: z.ZodType,
  errorMessage = "Faltan datos obligatorios para crear la planificación",
): RequestHandler {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      res.status(400).json({
        error: errorMessage,
        errors: result.error.issues,
      });
      return;
    }

    req.body = result.data;
    next();
  };
}
