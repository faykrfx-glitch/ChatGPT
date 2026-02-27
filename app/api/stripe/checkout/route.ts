export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { getStripe } from "@/lib/billing/stripe";
import { prisma } from "@/lib/db/prisma";
import { requireUser } from "@/lib/auth/session";

export async function POST() {
  const user = await requireUser();
  const stripe = getStripe();
  const dbUser = await prisma.user.findUniqueOrThrow({ where: { id: user.id } });

  const customerId = dbUser.stripeCustomerId || (await stripe.customers.create({ email: dbUser.email })).id;

  if (!dbUser.stripeCustomerId) {
    await prisma.user.update({ where: { id: user.id }, data: { stripeCustomerId: customerId } });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer: customerId,
    line_items: [{ price: process.env.STRIPE_PRICE_ID, quantity: 1 }],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/app/settings?upgraded=1`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing`
  });

  return NextResponse.json({ url: session.url });
}
