"use client";

import { upload } from "@vercel/blob/client";
import { coverFolder, materialFolder, safeFilename, submissionFolder } from "./shared";

export type UploadedFile = { pathname: string; filename: string };

/** PUT directo a S3. Devuelve null si el servidor no tiene S3 (entonces se usa Blob). */
async function uploadToS3(
  pathname: string,
  file: File,
  payload: Record<string, string>,
  onProgress?: (pct: number) => void,
): Promise<string | null> {
  const contentType = file.type || "application/octet-stream";
  const res = await fetch("/api/cursos/upload/s3", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ...payload, pathname, contentType, size: file.size }),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.error ?? "No se pudo subir el archivo");
  if (!data.enabled) return null;
  await new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", data.uploadUrl);
    xhr.setRequestHeader("content-type", contentType);
    if (onProgress) xhr.upload.onprogress = (e) => e.lengthComputable && onProgress((e.loaded / e.total) * 100);
    xhr.onload = () => (xhr.status < 300 ? resolve() : reject(new Error(`No se pudo subir el archivo (${xhr.status})`)));
    xhr.onerror = () => reject(new Error("No se pudo subir el archivo"));
    xhr.send(file);
  });
  return data.pathname as string;
}

/** Sube un archivo de curso directo del navegador (S3, o Blob privado). */
export async function uploadCourseFile(
  file: File,
  kind: "material" | "entrega" | "entrega-profesor",
  sessionId: string,
  onProgress?: (pct: number) => void,
  studentId = "",
): Promise<UploadedFile> {
  const folder = kind === "material" ? materialFolder(sessionId) : submissionFolder(sessionId, studentId);
  const s3Path = await uploadToS3(`${folder}${safeFilename(file.name)}`, file, { kind, sessionId, studentId }, onProgress);
  if (s3Path) return { pathname: s3Path, filename: file.name };
  const blob = await upload(`${folder}${safeFilename(file.name)}`, file, {
    access: "private",
    handleUploadUrl: "/api/cursos/upload",
    clientPayload: JSON.stringify({ kind, sessionId, studentId }),
    contentType: file.type || undefined,
    multipart: file.size > 50 * 1024 * 1024,
    onUploadProgress: onProgress ? (e) => onProgress(e.percentage) : undefined,
  });
  return { pathname: blob.pathname, filename: file.name };
}

/** Sube la portada de un curso (dashboard). */
export async function uploadCourseCover(file: File, courseId: string, onProgress?: (pct: number) => void): Promise<UploadedFile> {
  const s3Path = await uploadToS3(`${coverFolder(courseId)}${safeFilename(file.name)}`, file, { kind: "portada", courseId }, onProgress);
  if (s3Path) return { pathname: s3Path, filename: file.name };
  const blob = await upload(`${coverFolder(courseId)}${safeFilename(file.name)}`, file, {
    access: "private",
    handleUploadUrl: "/api/cursos/upload",
    clientPayload: JSON.stringify({ kind: "portada", courseId }),
    contentType: file.type || undefined,
    onUploadProgress: onProgress ? (e) => onProgress(e.percentage) : undefined,
  });
  return { pathname: blob.pathname, filename: file.name };
}
