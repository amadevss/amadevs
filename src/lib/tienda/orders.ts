import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { headObject, mediaConfigured } from "@/lib/media/s3";
import { STUDIO } from "./studio";

/** El zip publicado, o null si todavía no se sube (o no hay S3). */
export async function getZip(): Promise<{ size: number } | null> {
  if (!mediaConfigured()) return null;
  try {
    return await headObject(STUDIO.zipKey);
  } catch (err) {
    console.error("[tienda] zip", err);
    return null;
  }
}

/**
 * Dice si esa sesión de Checkout es una compra de Studio pagada y sin
 * reembolso ni disputa. Siempre se pregunta a Stripe: no se confía en la URL.
 */
export async function isPaidStudioOrder(sessionId: string): Promise<boolean> {
  if (!/^cs_(live|test)_[A-Za-z0-9]+$/.test(sessionId)) return false;
  try {
    const session = await getStripe().checkout.sessions.retrieve(sessionId, {
      expand: ["payment_intent.latest_charge"],
    });
    if (session.metadata?.kind !== "shop" || session.payment_status === "unpaid") return false;
    const intent = session.payment_intent as Stripe.PaymentIntent | null;
    const charge = intent?.latest_charge as Stripe.Charge | null | undefined;
    // Un reembolso parcial conserva la descarga, igual que en los cursos.
    return !charge?.refunded && !charge?.disputed;
  } catch (err) {
    console.error("[tienda] pedido", err);
    return false;
  }
}
