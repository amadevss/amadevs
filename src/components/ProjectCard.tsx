"use client";

import { useState } from "react";
import Image from "next/image";
import type { Project } from "@/lib/content";

export default function ProjectCard({ title, url, description, tags, thumbnail, thumbnailType, thumbnailAlt, status, category, color, linkVerified }: Project) {
  const [failed, setFailed] = useState(false);
  const host = new URL(url).hostname;
  const isRepo = host === "github.com";
  const hasThumbnail = thumbnail && !failed;
  const thumbnailLabel = thumbnailType === "screenshot" ? "Captura pública" : thumbnailType === "local-screenshot" ? "Captura local" : thumbnailType === "illustration" ? "Ilustración" : "Imagen del proyecto";
  const linkAvailable = linkVerified !== false;
  const monogram = title.split(/\s+/).slice(0, 2).map(word => word[0]).join("").toUpperCase();
  const accent = color || "#a5b4fc";
  const preview = (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121624] text-white">
      {hasThumbnail ? (
        <Image src={thumbnail} alt={thumbnailAlt ?? `${thumbnailLabel} de ${title}`} fill sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 320px" className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.025]" onError={() => setFailed(true)} />
      ) : (
        <div className="absolute inset-0 flex flex-col items-start justify-between p-5 sm:p-6" style={{ background: `radial-gradient(ellipse at 95% 0%, ${accent}38, transparent 65%), linear-gradient(145deg, #141827, #20263c)` }}>
          <span className="grid h-12 w-12 place-items-center rounded-xl border border-white/20 bg-white/10 font-display text-lg font-bold" style={{ color: accent }}>{monogram}</span>
          <div className="min-w-0">
            <p className="font-mono text-[10px] font-medium tracking-widest uppercase text-white/65">{isRepo ? "Proyecto GitHub" : "Proyecto web"}</p>
            <p className="mt-1 break-words font-display text-xl font-semibold leading-tight">{title}</p>
          </div>
        </div>
      )}
      <span className="absolute right-2.5 top-2.5 rounded-full bg-[#111827]/90 px-2.5 py-1 text-[10px] font-semibold text-white">{hasThumbnail ? thumbnailLabel : "Portada"}</span>
    </div>
  );
  return (
    <article className="surface-card group flex h-full min-w-0 flex-col overflow-hidden transition-shadow duration-300 hover:shadow-[var(--shadow-lg)]">
      {linkAvailable ? <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Abrir ${title} (nueva pestaña)`} className="block">{preview}</a> : preview}
      <div className="flex flex-1 min-w-0 flex-col gap-3 p-4 sm:p-5">
        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
          <span className="rounded-full border border-border bg-surface-2 px-2.5 py-1 text-[10px] font-semibold text-fg">{status ?? (category === "product" ? "Producto" : "Proyecto web")}</span>
          <span className="min-w-0 truncate text-[11px] text-subtle">{host}</span>
        </div>
        <h3 className="min-w-0 break-words font-display text-lg font-semibold tracking-tight">{title}</h3>
        <p className="text-[13px] leading-relaxed text-muted">{description}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-1" aria-label="Tecnologías y área">
          {tags.map(t => <li key={t} className="rounded-md border border-border bg-surface-2 px-2 py-1 text-[11px] font-medium text-subtle">{t}</li>)}
        </ul>
        <div className="border-t border-border pt-3">
          {linkAvailable ? <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${isRepo ? "Ver repositorio" : "Visitar sitio"} de ${title} (nueva pestaña)`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-ink transition hover:underline">{isRepo ? "Ver repositorio" : "Visitar sitio"}<svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7M8 7h9v9" /></svg></a> : <span className="text-xs text-subtle">Enlace pendiente de verificar</span>}
        </div>
      </div>
    </article>
  );
}
