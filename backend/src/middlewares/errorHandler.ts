/*centralizar el manejo de errores de Express. Así evitamos repetir respuestas de error en cada ruta y, 
especialmente, evitamos devolver un 400 cuando en realidad ocurrió un error interno del servidor (500).*/

//ErrorRequestHandler: indica que es un middleware especializado en errores.
import type { ErrorRequestHandler } from "express";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  console.error("Error en el servidor:", error);

  res.status(500).json({
    error: "Error interno del servidor",
  });
};
