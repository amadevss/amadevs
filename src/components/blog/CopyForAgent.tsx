"use client";

import { useState } from "react";

/** Botón para copiar el contexto de un bloque ```agent de un artículo. */
export default function CopyForAgent({ context }: { context: string }) {
  const [state, setState] = useState<"idle" | "ok" | "error">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(context);
      setState("ok");
    } catch {
      setState("error");
    }
    setTimeout(() => setState("idle"), 2500);
  }

  return (
    <div className="not-prose my-6 rounded-xl border border-border bg-surface-2 p-4">
      <button
        type="button"
        onClick={copy}
        className="rounded-lg px-4 py-2 text-sm font-semibold text-white"
        style={{ background: "var(--grad)" }}
      >
        {state === "ok" ? "Copiado, pégalo en tu agente" : "Copiar contexto para el agente"}
      </button>
      {state === "error" && (
        <p className="mt-2 text-sm text-subtle">No se pudo copiar. Ábrelo abajo y cópialo a mano.</p>
      )}
      <details className="mt-3">
        <summary className="cursor-pointer text-sm text-subtle">Ver lo que se copia</summary>
        <pre className="mt-2 max-h-96 overflow-auto rounded-lg bg-slate-900 p-4 text-xs text-slate-100">
          {context}
        </pre>
      </details>
    </div>
  );
}
