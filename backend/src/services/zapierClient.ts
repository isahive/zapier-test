import axios from "axios";
import { env } from "../config/env";

export type ZapierSendResult =
  | { sent: true; status: number }
  | { sent: false; status?: number; error: string };

export async function sendToZapier(payload: any): Promise<ZapierSendResult> {
  if (!env.ZAPIER_WEBHOOK_URL) {
    return { sent: false, error: "ZAPIER_WEBHOOK_URL not set" };
  }

  try {
    const res = await axios.post(env.ZAPIER_WEBHOOK_URL, payload, {
      timeout: env.HTTP_TIMEOUT_MS,
      headers: { "Content-Type": "application/json" },
    });

    return { sent: true, status: res.status };
  } catch (err: any) {
    const status = err?.response?.status;
    const error = err?.response?.data
      ? `Zapier error response: ${JSON.stringify(err.response.data)}`
      : (err?.message ?? "Unknown error sending to Zapier");

    return { sent: false, status, error };
  }
}
