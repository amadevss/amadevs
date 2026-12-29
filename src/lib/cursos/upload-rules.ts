import {
  courseExists,
  getEnrolledSession,
  getSessionStudent,
  getStudentSubmission,
  sessionExists,
  submissionBlockedReason,
} from "@/lib/cursos/queries";
import { hasDashboardSession } from "@/lib/cursos/server";
import { getCurrentStudent } from "@/lib/cursos/students";
import {
  MAX_COVER_BYTES,
  MAX_MATERIAL_BYTES,
  MAX_SUBMISSION_BYTES,
  coverFolder,
  materialFolder,
  submissionFolder,
} from "@/lib/cursos/shared";
import { assertSafePathname } from "@/lib/cursos/storage";

export type UploadPayload = { kind?: string; sessionId?: string; courseId?: string; studentId?: string };
type UploadRules = { maximumSizeInBytes: number; allowedContentTypes?: string[] };

/** Quién puede subir qué y con qué límites (igual para Blob y para S3). Lanza si no se permite. */
export async function uploadRules(pathname: string, payload: UploadPayload): Promise<UploadRules> {
  assertSafePathname(pathname);
  const sessionId = String(payload.sessionId ?? "");

  if (payload.kind === "portada") {
    const courseId = String(payload.courseId ?? "");
    if (!(await hasDashboardSession())) throw new Error("No autorizado");
    if (!(await courseExists(courseId))) throw new Error("Curso no encontrado");
    if (!pathname.startsWith(coverFolder(courseId))) throw new Error("Ruta inválida");
    return {
      maximumSizeInBytes: MAX_COVER_BYTES,
      allowedContentTypes: ["image/jpeg", "image/png", "image/webp", "image/avif"],
    };
  }

  if (payload.kind === "material") {
    if (!(await hasDashboardSession())) throw new Error("No autorizado");
    if (!(await sessionExists(sessionId))) throw new Error("Sesión no encontrada");
    if (!pathname.startsWith(materialFolder(sessionId))) throw new Error("Ruta inválida");
    return { maximumSizeInBytes: MAX_MATERIAL_BYTES };
  }

  if (payload.kind === "entrega-profesor") {
    if (!(await hasDashboardSession())) throw new Error("No autorizado");
    const student = await getSessionStudent(sessionId, String(payload.studentId ?? ""));
    if (!student) throw new Error("El alumno no está inscrito en este curso");
    if (!pathname.startsWith(submissionFolder(sessionId, student.id))) throw new Error("Ruta inválida");
    return { maximumSizeInBytes: MAX_SUBMISSION_BYTES };
  }

  if (payload.kind === "entrega") {
    const student = await getCurrentStudent();
    if (!student) throw new Error("Inicia sesión para entregar");
    const session = await getEnrolledSession(sessionId, student.id);
    if (!session) throw new Error("No estás inscrito en este curso");
    const blocked = submissionBlockedReason(session, await getStudentSubmission(session.id, student.id));
    if (blocked) throw new Error(blocked);
    if (!pathname.startsWith(submissionFolder(sessionId, student.id))) throw new Error("Ruta inválida");
    return { maximumSizeInBytes: MAX_SUBMISSION_BYTES };
  }

  throw new Error("Tipo de subida inválido");
}
