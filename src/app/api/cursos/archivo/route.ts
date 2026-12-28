import { NextRequest, NextResponse } from "next/server";
import { issueSignedToken, presignUrl } from "@vercel/blob";
import { canStudentSeeFile } from "@/lib/cursos/queries";
import { hasDashboardSession } from "@/lib/cursos/server";
import { getCurrentStudent } from "@/lib/cursos/students";
import { COVER_PREFIX, MATERIAL_PREFIX, SUBMISSION_PREFIX, safeFilename } from "@/lib/cursos/shared";
import { headObject, mediaConfigured, presignDownload } from "@/lib/media/s3";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const LINK_TTL_MS = 30 * 60 * 1000; // el enlace firmado dura 30 min

/**
 * Sirve un archivo privado de Blob: valida permisos y redirige a una URL
 * firmada temporal (así no pasa por la función y no hay límite de tamaño).
 * - Admin (dashboard): todo.
 * - Alumno: materiales de sus cursos y sus propias entregas.
 * - Cualquiera: portadas de cursos (se muestran en el catálogo).
 */
export async function GET(req: NextRequest) {
  const pathname = req.nextUrl.searchParams.get("p") ?? "";
  const download = req.nextUrl.searchParams.get("dl") === "1";

  let allowed = pathname.startsWith(`${COVER_PREFIX}/`) && !pathname.includes("..");
  if (!allowed && (pathname.startsWith(`${MATERIAL_PREFIX}/`) || pathname.startsWith(`${SUBMISSION_PREFIX}/`))) {
    if (await hasDashboardSession()) allowed = true;
    else {
      const student = await getCurrentStudent();
      allowed = !!student && (await canStudentSeeFile(pathname, student.id));
    }
  }
  if (!allowed) return NextResponse.json({ error: "No encontrado" }, { status: 404 });

  try {
    // Los archivos nuevos están en S3; los anteriores siguen en Blob.
    if (mediaConfigured() && !pathname.split("/").includes("..") && (await headObject(pathname).catch(() => null))) {
      const url = await presignDownload(
        pathname,
        LINK_TTL_MS / 1000,
        download ? { "response-content-disposition": `attachment; filename="${safeFilename(pathname.split("/").pop() ?? "")}"` } : undefined,
      );
      return NextResponse.redirect(url, { status: 302, headers: { "cache-control": "private, max-age=600" } });
    }
    const validUntil = Date.now() + LINK_TTL_MS;
    const token = await issueSignedToken({ pathname, operations: ["get"], validUntil });
    const { presignedUrl } = await presignUrl(token, {
      operation: "get",
      pathname,
      access: "private",
      validUntil,
    });
    const target = new URL(presignedUrl);
    if (download) target.searchParams.set("download", "1");
    return NextResponse.redirect(target, {
      status: 302,
      headers: { "cache-control": "private, max-age=600" },
    });
  } catch (err) {
    console.error("[cursos/archivo]", err);
    return NextResponse.json({ error: "No se pudo obtener el archivo" }, { status: 500 });
  }
}
