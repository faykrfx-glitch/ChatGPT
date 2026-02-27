export const dynamic = "force-dynamic";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { getStripe } from "@/lib/billing/stripe";
import { prisma } from "@/lib/db/prisma";

export async function POST(request: Request) {
  const body = await request.text();
  const sig = headers().get("stripe-signature");

  if (!sig || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Missing webhook secret" }, { status: 400 });
  }

  const stripe = getStripe();
  let event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "customer.subscription.updated" || event.type === "customer.subscription.created") {
    const subscription = event.data.object;
    await prisma.user.updateMany({
      where: { stripeCustomerId: subscription.customer as string },
      data: {
        plan: subscription.status === "active" ? "PREMIUM" : "FREE",
        stripeSubscriptionId: subscription.id,
        subscriptionStatus: subscription.status
      }
    });
  }

  if (event.type === "customer.subscription.deleted") {
    const subscription = event.data.object;
    await prisma.user.updateMany({
      where: { stripeCustomerId: subscription.customer as string },
      data: { plan: "FREE", subscriptionStatus: "canceled" }
    });
  }

  return NextResponse.json({ received: true });
}
