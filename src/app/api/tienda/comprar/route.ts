import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { getZip } from "@/lib/tienda/orders";
import { STUDIO } from "@/lib/tienda/studio";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Abre el pago de Stripe para Studio. Lo llama el formulario de /shop. */
export async function POST(req: NextRequest) {
  const host = req.headers.get("host") ?? req.nextUrl.host;
  const proto = req.headers.get("x-forwarded-proto") ?? req.nextUrl.protocol.replace(":", "");
  const shop = `${proto}://${host}/shop`;

  // Sin archivo que entregar no se cobra.
  if (!(await getZip())) return NextResponse.redirect(shop, 303);

  const metadata = { kind: "shop", product: "studio" };
  try {
    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      locale: "es",
      payment_method_types: ["card"],
      allow_promotion_codes: true,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: STUDIO.currency,
            unit_amount: STUDIO.priceCents,
            product_data: { name: "Studio para Windows", description: "Instalador y guía. Pago único." },
          },
        },
      ],
      metadata,
      payment_intent_data: { description: "Studio para Windows", metadata },
      success_url: `${shop}/descarga?pago={CHECKOUT_SESSION_ID}`,
      cancel_url: shop,
    });
    if (!session.url) throw new Error("Stripe no devolvió la URL de pago");
    return NextResponse.redirect(session.url, 303);
  } catch (err) {
    console.error("[tienda/comprar]", err);
    return NextResponse.redirect(`${shop}?error=pago`, 303);
  }
}
