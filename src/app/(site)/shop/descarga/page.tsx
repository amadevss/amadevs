import type { Metadata } from "next";
import Link from "next/link";
import { getZip, isPaidStudioOrder } from "@/lib/tienda/orders";

export const metadata: Metadata = {
  title: "Tu descarga",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export const dynamic = "force-dynamic";

export default async function DescargaPage({ searchParams }: { searchParams: Promise<{ pago?: string }> }) {
  const { pago = "" } = await searchParams;
  const [paid, zip] = await Promise.all([isPaidStudioOrder(pago), getZip()]);

  return (
    <div className="mx-auto max-w-lg py-14 text-center sm:py-20">
      {paid ? (
        <>
          <h1 className="font-display text-3xl font-bold tracking-tight">¡Gracias por tu compra!</h1>
          <p className="mt-3 text-muted">
            Guarda esta página en tus favoritos: con ella puedes volver a descargar Studio.
          </p>
          {zip ? (
            <a href={`/api/tienda/descargar?pago=${encodeURIComponent(pago)}`} className="btn btn-primary mt-8 min-h-12">
              Descargar el zip ({Math.round(zip.size / 1024 / 1024)} MB)
            </a>
          ) : (
            <p className="mt-8">El archivo no está disponible en este momento. Vuelve a intentar más tarde.</p>
          )}
        </>
      ) : (
        <>
          <h1 className="font-display text-3xl font-bold tracking-tight">No encontramos ese pago</h1>
          <p className="mt-3 text-muted">Abre la liga que te apareció al terminar de pagar.</p>
          <Link href="/shop" className="btn btn-ghost mt-8 min-h-12">
            Ir a la tienda
          </Link>
        </>
      )}
    </div>
  );
}
