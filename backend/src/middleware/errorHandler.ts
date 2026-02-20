import type { NextFunction, Request, Response } from "express";

export function errorHandler(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  const status = typeof err?.status === "number" ? err.status : 500;
  const message = err?.message ?? "Internal Server Error";

  console.error("[errorHandler]", { status, message, stack: err?.stack });

  res.status(status).json({
    ok: false,
    error: {
      message,
    },
  });
}
