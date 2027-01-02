import { NextRequest, NextResponse } from "next/server";
import { hasDashboardSession } from "@/lib/cursos/server";
import { mediaConfigured, presignSizedUpload } from "@/lib/media/s3";
import { STUDIO } from "@/lib/tienda/studio";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const bad = (msg: string, status = 400) => NextResponse.json({ error: msg }, { status });

/** URL firmada para reemplazar el zip que reciben los compradores. */
export async function POST(req: NextRequest) {
  if (!(await hasDashboardSession())) return bad("No autorizado", 401);
  if (!mediaConfigured()) return bad("El almacenamiento no está configurado", 503);
  const body = await req.json().catch(() => ({}));
  const size = Number(body?.size);
  if (!(size > 0 && size <= STUDIO.maxZipBytes)) return bad("El zip debe pesar menos de 300 MB");
  return NextResponse.json({ uploadUrl: await presignSizedUpload(STUDIO.zipKey, "application/zip", size) });
}
