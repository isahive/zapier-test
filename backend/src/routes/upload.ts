import { Router } from "express";
import multer from "multer";
import { env } from "../config/env";
import { generateMockTakeoff } from "../services/mockTakeoff";
import { sendToZapier } from "../services/zapierClient";
import { uploadPlan, getJobResult } from "../services/kreoClient";

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 25 * 1024 * 1024, // 25MB
  },
});

function isPdf(mime: string | undefined, originalName: string | undefined) {
  const byMime = mime === "application/pdf";
  const byExt = (originalName ?? "").toLowerCase().endsWith(".pdf");
  return byMime || byExt;
}

router.post("/upload", upload.single("file"), async (req, res, next) => {
  try {
    const file = req.file;

    if (!file) {
      return res
        .status(400)
        .json({ ok: false, error: { message: 'Missing file field "file"' } });
    }

    console.log("[upload] received", {
      fileName: file.originalname,
      mimeType: file.mimetype,
      size: file.size,
    });

    if (!isPdf(file.mimetype, file.originalname)) {
      return res
        .status(400)
        .json({
          ok: false,
          error: { message: "Not a PDF. Please upload a PDF file." },
        });
    }

    const useKreo = env.USE_KREO;
    console.log("[upload] mode", useKreo ? "KREO (REAL/STUB)" : "MOCK");

    let takeoff: any;

    if (useKreo) {
      // ⚠️ Esto va a lanzar error hasta que pegues endpoints reales en kreoClient.ts
      const jobId = await uploadPlan(file.buffer, file.originalname);
      takeoff = await getJobResult(jobId);
    } else {
      takeoff = generateMockTakeoff();
    }

    const payload = {
      source: "test-app",
      timestamp: new Date().toISOString(),
      fileName: file.originalname,
      takeoff,
      meta: { useKreo },
    };

    console.log("[zapier] sending payload", payload);

    // SIEMPRE enviar a Zapier (aunque luego falle, respondemos con sent=false)
    const zapierResult = await sendToZapier(payload);

    console.log("[zapier] result", zapierResult);

    return res.json({
      ok: true,
      takeoff,
      zapier: zapierResult,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
