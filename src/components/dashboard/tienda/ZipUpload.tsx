"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

/** Sube el zip directo del navegador al S3. */
export default function ZipUpload({ hasZip }: { hasZip: boolean }) {
  const router = useRouter();
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function send(file: File) {
    if (!file.name.toLowerCase().endsWith(".zip")) return setStatus("Elige un archivo .zip");
    setBusy(true);
    setStatus("Subiendo…");
    try {
      const res = await fetch("/api/dashboard/tienda/subir", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ size: file.size }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.uploadUrl) throw new Error(data?.error ?? "No se pudo subir");
      const put = await fetch(data.uploadUrl, {
        method: "PUT",
        headers: { "content-type": "application/zip" },
        body: file,
      });
      if (!put.ok) throw new Error(`No se pudo subir (${put.status})`);
      setStatus("Listo: ya se puede comprar.");
      router.refresh();
    } catch (err) {
      setStatus((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-3">
      <label className="btn btn-primary min-h-11 w-fit cursor-pointer">
        {busy ? "Subiendo…" : hasZip ? "Reemplazar el zip" : "Subir el zip"}
        <input
          type="file"
          accept=".zip,application/zip"
          className="sr-only"
          disabled={busy}
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (file) void send(file);
          }}
        />
      </label>
      <p role="status" className="text-sm text-muted">
        {status}
      </p>
    </div>
  );
}
