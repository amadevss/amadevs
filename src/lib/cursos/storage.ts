import { head } from "@vercel/blob";
import { headObject, mediaConfigured } from "@/lib/media/s3";

/** Rechaza rutas con "." o "..": en S3 apuntarían a otra carpeta. */
export function assertSafePathname(pathname: string): void {
  if (pathname.split("/").some((part) => part === "." || part === "..")) throw new Error("Ruta inválida");
}

/** Tamaño y tipo de un archivo de curso, esté en S3 o (los anteriores) en Blob. Lanza si no existe. */
export async function headCourseFile(pathname: string): Promise<{ size: number; contentType: string }> {
  assertSafePathname(pathname);
  if (mediaConfigured()) {
    const meta = await headObject(pathname).catch(() => null);
    if (meta) return meta;
  }
  return head(pathname);
}
