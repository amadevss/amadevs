import { NextRequest, NextResponse } from "next/server";
import { presignDownload } from "@/lib/media/s3";
import { getZip, isPaidStudioOrder } from "@/lib/tienda/orders";
import { STUDIO } from "@/lib/tienda/studio";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Comprueba el pago y manda a una liga temporal del zip. */
export async function GET(req: NextRequest) {
  const pago = req.nextUrl.searchParams.get("pago") ?? "";
  if (!(await isPaidStudioOrder(pago))) {
    return NextResponse.json({ error: "No encontramos un pago de Studio" }, { status: 403 });
  }
  if (!(await getZip())) {
    return NextResponse.json({ error: "El archivo no está disponible" }, { status: 503 });
  }
  return NextResponse.redirect(await presignDownload(STUDIO.zipKey, 10 * 60), 303);
}
