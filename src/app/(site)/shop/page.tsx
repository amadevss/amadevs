import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Poiret_One } from "next/font/google";
import { Captura, DecoFan, Movimiento } from "@/components/tienda/Deco";
import Piano from "@/components/tienda/Piano";
import { getZip } from "@/lib/tienda/orders";
import "./shop.css";

const deco = Poiret_One({ variable: "--font-deco", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: "Studio para Windows",
  description: "Toca tu app, dilo con tus palabras y mira el cambio. Instalador para Windows 11, pago único de 22 USD.",
  alternates: { canonical: "/shop" },
};

export const dynamic = "force-dynamic";

function Comprar({ disponible }: { disponible: boolean }) {
  return (
    <form action="/api/tienda/comprar" method="post">
      <button type="submit" className="btn btn-primary min-h-12 w-full justify-center px-8" disabled={!disponible}>
        {disponible ? "Comprar y descargar" : "Muy pronto"}
      </button>
    </form>
  );
}

function Paso({ titulo, children, imagen }: { titulo: string; children: ReactNode; imagen: ReactNode }) {
  return (
    <li className="grid items-center gap-6 md:grid-cols-2 md:gap-10 md:even:[&>div:first-child]:order-2">
      <div>
        <h3 className="font-display text-xl font-semibold">{titulo}</h3>
        <div className="mt-2 grid gap-2 text-muted">{children}</div>
      </div>
      <div>{imagen}</div>
    </li>
  );
}

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const [{ error }, zip] = await Promise.all([searchParams, getZip()]);
  const disponible = Boolean(zip);

  return (
    <div className={`${deco.variable} pb-6`}>
      <section className="relative -mx-2 px-2 pb-10 pt-12 text-center sm:pt-16">
        <DecoFan className="!h-[420px] !bottom-auto top-0" />
        <div className="relative">
          <p className="sx-filo text-xs font-semibold uppercase tracking-[0.35em]">Tienda</p>
          <h1 className="sx-titulo mt-4 text-7xl sm:text-8xl">
            <span className="text-gradient">Studio</span>
          </h1>
          <p className="sx-titulo text-2xl sm:text-3xl">para Windows</p>
          <p className="mx-auto mt-4 max-w-md text-lg text-muted">
            Toca tu app, dilo con tus palabras y mira el cambio.
          </p>
          <div className="mx-auto mt-6 grid max-w-xs gap-3">
            <a href="#comprar" className="btn btn-primary min-h-12 justify-center">
              Por 22 USD, un solo pago
            </a>
            <a href="#tutorial" className="btn btn-ghost min-h-12 justify-center">
              Ver cómo funciona
            </a>
          </div>
        </div>
      </section>

      <Captura
        nombre="portada"
        alt="Studio con el título de una página seleccionado para cambiarlo"
        width={1600}
        height={975}
      />
      <p className="mt-4 text-center text-xs text-muted">Capturas de Studio 0.5.0 con un proyecto de ejemplo.</p>

      <section className="py-14 text-center" aria-label="Un descanso musical">
        <p className="sx-titulo mb-5 text-2xl">Tres movimientos, como en una pieza</p>
        <Piano />
        <p className="mt-3 text-xs text-muted">Puedes tocarlo.</p>
      </section>

      <section id="tutorial" className="scroll-mt-24">
        <Movimiento numero="I" titulo="Instálalo" nota="No pide permisos de administrador." />
        <ol className="mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-3">
          {[
            ["1. Saca el instalador", "Después de pagar, descarga el zip y saca Studio-Setup-x64.exe."],
            ["2. Ábrelo", "Pulsa Instalar y, al final, Terminar."],
            ["3. Listo", "Queda el acceso “Studio Desktop” en tu escritorio."],
          ].map(([titulo, texto]) => (
            <li key={titulo} className="surface-card p-5">
              <h3 className="font-display font-semibold">{titulo}</h3>
              <p className="mt-1 text-sm text-muted">{texto}</p>
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-4 max-w-3xl border border-[var(--accent)] p-4 text-sm">
          <strong>El instalador todavía no está firmado.</strong> Windows puede mostrar “Windows protegió su PC”. Para
          seguir, elige “Más información” y después “Ejecutar de todas formas”.
        </p>
      </section>

      <section className="pt-20">
        <Movimiento numero="II" titulo="Ábrelo por primera vez" nota="Con tu app ya corriendo, como siempre." />
        <ol className="mt-8 grid gap-10">
          <Paso
            titulo="Deja que encuentre tu app"
            imagen={
              <Captura nombre="abrir" alt="Studio preguntando si quieres editar el proyecto que está corriendo" width={900} height={750} />
            }
          >
            <p>Arranca tu app en tu compu y abre Studio. Si la detecta, pulsa “Editarlo”.</p>
            <p>Si no, pulsa “Conectar proyecto”, escribe el puerto y la carpeta.</p>
          </Paso>
        </ol>
      </section>

      <section className="pt-20">
        <Movimiento numero="III" titulo="Haz tu primer cambio" nota="Señala, pide y revisa." />
        <ol className="mt-8 grid gap-14">
          <Paso
            titulo="Señala"
            imagen={<Captura nombre="senala" alt="Un título seleccionado y el botón Usar en el chat" width={900} height={630} />}
          >
            <p>Pulsa “Seleccionar”, haz clic en lo que quieres cambiar y después en “Usar en el chat”.</p>
          </Paso>
          <Paso
            titulo="Pide"
            imagen={<Captura nombre="pide" alt="El menú con Consultar, Planificar y Editar" width={760} height={644} />}
          >
            <p>Cambia “Consultar” a “Editar”, porque “Consultar” no modifica archivos.</p>
            <p>Escribe con tus palabras. Si te pide permiso para cambiar un archivo, apruébalo.</p>
          </Paso>
          <Paso
            titulo="Revisa"
            imagen={<Captura nombre="revisa" alt="El panel de Git con un archivo cambiado junto a la página ya cambiada" width={1100} height={669} />}
          >
            <p>Mira tu app con el cambio y abre Git para ver qué archivos se tocaron antes de guardarlos.</p>
          </Paso>
        </ol>
      </section>

      <section id="comprar" className="scroll-mt-24 pt-20">
        <div className="sx-carta relative mx-auto max-w-md overflow-hidden p-7 text-center">
          <h2 className="sx-titulo text-3xl">Llévate Studio</h2>
          <p className="mt-4 font-display text-5xl font-bold">
            $22 <span className="text-base font-medium text-muted">USD · pago único</span>
          </p>
          <ul className="mx-auto mt-4 grid max-w-xs gap-1.5 text-left text-sm">
            <li>✓ Instalador para Windows 11 (64 bits)</li>
            <li>✓ Guía de instalación, en un zip</li>
          </ul>
          <div className="mt-6">
            <Comprar disponible={disponible} />
          </div>
          {error ? (
            <p role="alert" className="mt-3 text-sm text-accent">
              No se pudo abrir el pago. Intenta de nuevo.
            </p>
          ) : null}
          <p className="mt-4 text-xs text-muted">
            Necesitas Git y tu propia cuenta del agente de IA que uses (Claude Code, Codex o Antigravity); no van
            incluidos.
          </p>
        </div>
      </section>
    </div>
  );
}
