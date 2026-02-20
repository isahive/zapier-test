import { useState } from "react";
import { api } from "./api";

export default function App() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  async function onUpload() {
    setError(null);
    setResult(null);

    if (!file) {
      setError("Selecciona un PDF primero.");
      return;
    }

    if (
      !file.name.toLowerCase().endsWith(".pdf") &&
      file.type !== "application/pdf"
    ) {
      setError("No parece PDF. Selecciona un archivo .pdf");
      return;
    }

    const form = new FormData();
    form.append("file", file);

    setLoading(true);
    try {
      const res = await api.post("/api/upload", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(res.data);
    } catch (err: any) {
      const msg =
        err?.response?.data?.error?.message ??
        err?.message ??
        "Error subiendo el archivo";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        fontFamily: "system-ui",
        padding: 24,
        maxWidth: 900,
        margin: "0 auto",
      }}
    >
      <h1>MVP Upload PDF → Takeoff (MOCK/Kreo) → Zapier</h1>

      <p>
        Backend: <code>{import.meta.env.VITE_API_BASE}</code>
      </p>

      <div
        style={{
          display: "flex",
          gap: 12,
          alignItems: "center",
          marginTop: 16,
        }}
      >
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
        <button onClick={onUpload} disabled={loading}>
          {loading ? "Subiendo..." : "Upload"}
        </button>
      </div>

      {error && (
        <div style={{ marginTop: 16, color: "crimson" }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {result && (
        <div style={{ marginTop: 16 }}>
          <h3>Respuesta del backend:</h3>
          <pre
            style={{
              background: "#111",
              color: "#0f0",
              padding: 12,
              borderRadius: 8,
              overflow: "auto",
            }}
          >
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}

      <hr style={{ margin: "24px 0" }} />

      <h3>Notas</h3>
      <ul>
        <li>
          Si <code>zapier.sent</code> sale <code>false</code>, revisa{" "}
          <code>ZAPIER_WEBHOOK_URL</code> en el backend.
        </li>
        <li>
          Modo Kreo real está en STUB: activa con <code>USE_KREO=true</code> y
          pega endpoints reales en{" "}
          <code>backend/src/services/kreoClient.ts</code>.
        </li>
      </ul>
    </div>
  );
}
