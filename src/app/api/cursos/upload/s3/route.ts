import { randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { uploadRules, type UploadPayload } from "@/lib/cursos/upload-rules";
import { mediaConfigured, presignSizedUpload } from "@/lib/media/s3";

/** URL firmada para que el navegador suba un archivo de curso directo a S3. */
export async function POST(req: NextRequest) {
  if (!mediaConfigured()) return NextResponse.json({ enabled: false });
  const body = (await req.json().catch(() => null)) as
    | (UploadPayload & { pathname?: string; contentType?: string; size?: number })
    | null;
  if (!body) return NextResponse.json({ error: "JSON inválido" }, { status: 400 });

  try {
    const pathname = String(body.pathname ?? "");
    const contentType = String(body.contentType || "application/octet-stream");
    const size = Number(body.size);
    const rules = await uploadRules(pathname, body);
    if (!(size > 0 && size <= rules.maximumSizeInBytes)) throw new Error("El archivo es demasiado grande");
    if (rules.allowedContentTypes && !rules.allowedContentTypes.includes(contentType)) {
      throw new Error("Tipo de archivo no permitido");
    }
    const slash = pathname.lastIndexOf("/") + 1;
    const key = `${pathname.slice(0, slash)}${randomBytes(6).toString("hex")}-${pathname.slice(slash)}`;
    return NextResponse.json({ enabled: true, pathname: key, uploadUrl: await presignSizedUpload(key, contentType, size) });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 400 });
  }
}
