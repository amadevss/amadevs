import { NextRequest, NextResponse } from "next/server";
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { uploadRules, type UploadPayload } from "@/lib/cursos/upload-rules";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Emite tokens para que el navegador suba directo a Vercel Blob (privado).
 * - kind "entrega": alumno con sesión, inscrito, y con la entrega abierta.
 * - kind "material": solo con sesión de dashboard.
 * - kind "entrega-profesor": el profesor sube archivos a la entrega de un
 *   alumno inscrito (solo dashboard).
 * - kind "portada": imagen de portada de un curso, solo dashboard.
 * El registro en la base de datos se hace después con otra llamada.
 */
export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as HandleUploadBody | null;
  if (!body) return NextResponse.json({ error: "JSON inválido" }, { status: 400 });

  try {
    const result = await handleUpload({
      body,
      request: req,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        const payload = JSON.parse(clientPayload ?? "{}") as UploadPayload;
        return { addRandomSuffix: true, ...(await uploadRules(pathname, payload)) };
      },
    });
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 400 });
  }
}
