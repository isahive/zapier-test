import request from "supertest";
import { createApp } from "../app";
import axios from "axios";

jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("POST /api/upload", () => {
  beforeEach(() => {
    mockedAxios.post.mockResolvedValue({
      status: 200,
      data: { ok: true },
    } as any);
  });

  it("uploads a fake PDF and returns ok true + takeoff (MOCK), and does not call Zapier real", async () => {
    const app = createApp();

    // PDF mínimo (no importa contenido real para este test)
    const fakePdf = Buffer.from(
      "%PDF-1.4\n1 0 obj\n<<>>\nendobj\ntrailer\n<<>>\n%%EOF",
    );

    const res = await request(app)
      .post("/api/upload")
      .attach("file", fakePdf, {
        filename: "planos.pdf",
        contentType: "application/pdf",
      });

    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(res.body.takeoff).toBeTruthy();
    expect(res.body.takeoff.walls_area_m2).toBeDefined();

    // Zapier "mockeado": verificamos que el POST se intentó
    expect(mockedAxios.post).toHaveBeenCalledTimes(1);

    const [url, payload] = mockedAxios.post.mock.calls[0];
    expect(typeof url).toBe("string");
    expect(payload).toMatchObject({
      source: "test-app",
      fileName: "planos.pdf",
      meta: { useKreo: false },
    });
    expect(payload.takeoff).toBeTruthy();
  });
});
