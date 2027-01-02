import type { Metadata } from "next";
import { getZip } from "@/lib/tienda/orders";

export const metadata: Metadata = {
  title: "Studio para Windows",
  description: "Edita tu app web mientras la ves. Instalador para Windows 11, pago único de 22 USD.",
  alternates: { canonical: "/shop" },
};

export const dynamic = "force-dynamic";

const PASOS = [
  ["Conecta", "Abre tu app como siempre y Studio la detecta."],
  ["Señala", "Haz clic en lo que quieres cambiar."],
  ["Pide", "Escribe con tus palabras y revisa los cambios."],
];

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const [{ error }, zip] = await Promise.all([searchParams, getZip()]);

  return (
    <div className="py-10 sm:py-16">
      <p className="eyebrow">Tienda</p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
        <span className="text-gradient">Studio</span> para Windows
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted">Edita tu app web mientras la ves, con tu agente de IA al lado.</p>

      <div className="mt-8 grid gap-5 md:grid-cols-[3fr_2fr]">
        <ol className="grid gap-3">
          {PASOS.map(([titulo, texto], i) => (
            <li key={titulo} className="surface-card flex gap-4 p-5">
              <span
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full font-display font-bold text-white"
                style={{ background: "var(--grad)" }}
              >
                {i + 1}
              </span>
              <div>
                <h2 className="font-display font-semibold">{titulo}</h2>
                <p className="text-sm text-muted">{texto}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="surface-card flex flex-col gap-4 p-6">
          <p className="font-display text-5xl font-bold">
            $22 <span className="text-base font-medium text-muted">USD · pago único</span>
          </p>
          <ul className="grid gap-1.5 text-sm">
            <li>✓ Instalador para Windows 11 (64 bits)</li>
            <li>✓ Guía de instalación en un zip</li>
          </ul>
          <form action="/api/tienda/comprar" method="post">
            <button type="submit" className="btn btn-primary min-h-12 w-full justify-center" disabled={!zip}>
              {zip ? "Comprar y descargar" : "Muy pronto"}
            </button>
          </form>
          {error ? (
            <p role="alert" className="text-sm text-accent">
              No se pudo abrir el pago. Intenta de nuevo.
            </p>
          ) : null}
          <p className="text-xs text-muted">
            Necesitas Git y tu propia cuenta del agente de IA que uses; no van incluidos.
          </p>
        </div>
      </div>
    </div>
  );
}
