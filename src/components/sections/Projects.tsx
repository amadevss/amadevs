"use client";

import { useState } from "react";
import SectionHeading from "../SectionHeading";
import ProjectCard from "../ProjectCard";
import { projects, type ProjectCategory } from "@/lib/content";

const filters: { label: string; value: "all" | ProjectCategory }[] = [
  { label: "Todos", value: "all" },
  { label: "Productos propios", value: "product" },
  { label: "Código abierto", value: "open-source" },
  { label: "Proyectos web", value: "client" },
];

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]["value"]>("all");
  const shown = projects.filter(project => filter === "all" || (project.category ?? "client") === filter);
  return (
    <section id="proyectos" className="scroll-mt-24 py-10 sm:py-16">
      <SectionHeading eyebrow="Portafolio" emoji="🚀" title="Proyectos y contribuciones" description="Productos propios, herramientas abiertas y plataformas web para educación, deporte y negocios. Explora cada proyecto por su enfoque y estado." />
      <div className="mb-5 flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar proyectos">
        {filters.map(({label, value}) => <button type="button" key={value} aria-pressed={filter === value} onClick={() => setFilter(value)} className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition ${filter === value ? "border-primary bg-primary-soft text-primary-ink" : "border-border bg-surface text-muted hover:text-fg"}`}>{label}</button>)}
      </div>
      <p aria-live="polite" className="mb-4 text-xs text-subtle">{shown.length} {shown.length === 1 ? "proyecto" : "proyectos"}</p>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map(project => <ProjectCard key={project.url} {...project} />)}
      </div>
    </section>
  );
}
