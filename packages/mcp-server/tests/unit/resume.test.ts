import { afterEach, expect, it, vi } from "vitest";
import { KolmoPdfClient } from "../../src/client.js";
import { convertInputSchema } from "../../src/tools/convert.js";
import { parsePdfInputSchema } from "../../src/tools/parse-pdf.js";
import { translatePdfInputSchema } from "../../src/tools/translate-pdf.js";

const client = new KolmoPdfClient({
  baseUrl: "https://example.test", apiKey: "test", httpTimeoutMs: 1000, uploadTimeoutMs: 1000,
});
const uploadId = "692199db-55c8-4ccc-b04d-e129d6c08ddb";

afterEach(() => { vi.unstubAllGlobals(); });

it.each([
  ["parse", parsePdfInputSchema],
  ["translatePdf", translatePdfInputSchema],
  ["convert", convertInputSchema],
] as const)("%s preserves the upload ID after an interrupted commit", async (operation, schema) => {
  const file = Buffer.alloc(2 * 1024 * 1024 + 1);
  const args = schema.parse({ file_path: "sample", upload_id: uploadId });
  const send = vi.fn(async (url: URL | string, init: RequestInit) => {
    if (String(url).endsWith("/uploads")) {
      expect(JSON.parse(String(init.body)).uploadId).toBe(uploadId);
      return Response.json({ uploadId, chunkSize: file.length, chunks: [] });
    }
    if (String(url).endsWith("/commit")) return Response.json({ message: "Pending" }, { status: 503 });
    return Response.json({});
  });
  vi.stubGlobal("fetch", send);
  await expect(client[operation](file, args, "sample")).rejects.toThrow(`upload_id=${uploadId}`);
});
