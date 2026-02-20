import dotenv from "dotenv";

dotenv.config();

function requireEnv(key: string): string {
  const v = process.env[key];
  if (!v) throw new Error(`Missing required env var: ${key}`);
  return v;
}

export const env = {
  PORT: Number(process.env.PORT ?? "4000"),
  NODE_ENV: process.env.NODE_ENV ?? "development",
  CORS_ORIGIN: process.env.CORS_ORIGIN ?? "http://localhost:5173",

  ZAPIER_WEBHOOK_URL: process.env.ZAPIER_WEBHOOK_URL ?? "",

  USE_KREO: (process.env.USE_KREO ?? "false").toLowerCase() === "true",

  HTTP_TIMEOUT_MS: Number(process.env.HTTP_TIMEOUT_MS ?? "10000"),

  // Kreo (stubs)
  KREO_API_BASE: process.env.KREO_API_BASE ?? "",
  KREO_API_KEY: process.env.KREO_API_KEY ?? "",
};

// Si estás en modo real (USE_KREO=true), exigimos variables mínimas de Kreo
export function validateEnv() {
  if (env.USE_KREO) {
    // no inventamos endpoints, pero sí validamos que tengas base/key
    if (!env.KREO_API_BASE)
      throw new Error("USE_KREO=true but KREO_API_BASE is missing");
    if (!env.KREO_API_KEY)
      throw new Error("USE_KREO=true but KREO_API_KEY is missing");
  }
}
