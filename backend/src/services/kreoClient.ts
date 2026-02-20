import axios from "axios";
import { env } from "../config/env";

// ⚠️ IMPORTANTE:
// - Este archivo es un STUB.
// - NO inventamos endpoints reales.
// - Aquí solo dejamos la estructura y los TODOs para que pegues lo real cuando lo tengas.

export type TakeoffJson = Record<string, any>;

const kreoHttp = axios.create({
  baseURL: env.KREO_API_BASE || undefined,
  timeout: env.HTTP_TIMEOUT_MS,
  headers: env.KREO_API_KEY
    ? {
        Authorization: `Bearer ${env.KREO_API_KEY}`,
      }
    : undefined,
});

export async function uploadPlan(
  _pdfBuffer: Buffer,
  _fileName: string,
): Promise<string> {
  // TODO(KREO):
  // 1) Lee la documentación oficial de Kreo.
  // 2) Identifica el endpoint para subir planos (probablemente multipart o raw bytes).
  // 3) Implementa aquí el request real y devuelve un jobId.

  // Ejemplo (NO REAL, NO USAR):
  // const form = new FormData(); form.append("file", new Blob([...]), fileName)
  // const res = await kreoHttp.post("/plans/upload", form)
  // return res.data.jobId

  throw new Error(
    "Kreo uploadPlan STUB: pega aquí el endpoint real de Kreo (TODO).",
  );
}

export async function getJobResult(_jobId: string): Promise<TakeoffJson> {
  // TODO(KREO):
  // 1) Identifica el endpoint para consultar el estado/resultado del job.
  // 2) Implementa polling o consulta única, según Kreo.
  // 3) Devuelve el JSON final de takeoff.

  throw new Error(
    "Kreo getJobResult STUB: pega aquí el endpoint real de Kreo (TODO).",
  );
}
