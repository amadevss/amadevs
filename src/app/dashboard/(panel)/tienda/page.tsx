import type { Metadata } from "next";
import ZipUpload from "@/components/dashboard/tienda/ZipUpload";
import { PageHeader } from "@/components/ui/kit";
import { requireDashboard } from "@/lib/dashboard/auth";
import { getZip } from "@/lib/tienda/orders";

export const metadata: Metadata = { title: "Tienda" };

export default async function TiendaPage() {
  await requireDashboard();
  const zip = await getZip();
  return (
    <>
      <PageHeader title="Tienda" description="El zip que recibe quien compra Studio." />
      <div className="surface-card mt-6 grid gap-4 p-6">
        <p>
          {zip
            ? `Publicado: Studio-Windows.zip (${Math.round(zip.size / 1024 / 1024)} MB)`
            : "Todavía no hay zip. La tienda muestra “Muy pronto”."}
        </p>
        <ZipUpload hasZip={Boolean(zip)} />
      </div>
    </>
  );
}
