import { db } from "@/lib/db";
import { stripe } from "@/modules/stripe/config/stripe";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    //! 1 exract the deatails
    const body = await req.text();
    const headersList = await headers();
    const signature = headersList.get("stripe-signature");

    console.log("📥 Webhook received");

    if (!signature) {
      console.error("❌ No signature");
      return NextResponse.json({ error: "No signature" }, { status: 400 });
    }

    if (!process.env.STRIPE_WEBHOOK_SECRET) {
      console.log("❌ Stripe Webhook Secret Not Set");
      return NextResponse.json(
        { error: "Web Hook secret Not Configured" },
        { status: 500 },
      );
    }

    let event;

    try {
      event = stripe.webhooks.constructEvent(
        body,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET,
      );

      console.log("✅ Event verified:", event.type);
    } catch (err) {
      console.error(`❌ Webhook signature verification failed: ${err}`);
      return NextResponse.json(
        { error: `Webhook Error: ${err}` },
        { status: 400 },
      );
    }

    // !Handle the event

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        const userId = session.metadata?.userId;

        if (!userId) break;

        console.log("🎉 Checkout completed for user:", userId);

        const customerid =
          typeof session.customer === "string"
            ? session.customer
            : session.customer?.id;

        if (userId && session.customer) {
          await db.user.update({
            where: { id: userId },
            data: {
              plan: "PREMIUM",
              stripeCustmerId: customerid,
            },
          });

          console.log(`✅ User ${userId} upgraded to PREMIUM`);
        } else {
          console.warn("⚠️ Missing userId or customer");
        }
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object;

        const customerId =
          typeof subscription.customer === "string"
            ? subscription.customer
            : subscription.customer?.id;

        if (!customerId) {
          console.warn("❌ No customerId in subscription.deleted event");
          break;
        }

        console.log("🔻 Subscription deleted:", customerId);

        const user = await db.user.findUnique({
          where: { stripeCustmerId: customerId },
        });

        if (user) {
          await db.user.update({
            where: { id: user.id },
            data: { plan: "FREE" },
          });
          console.log(`⬇️ User ${user.id} downgraded to FREE`);
        }
        break;
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object;

        const customerId =
          typeof subscription.customer === "string"
            ? subscription.customer
            : subscription.customer?.id;

        if (!customerId) {
          console.warn("❌ No customerId in subscription.deleted event");
          break;
        }

        console.log("🔄 Subscription updated:", customerId);

        if (subscription.status === "active") {
          const user = await db.user.findUnique({
            where: { stripeCustmerId: customerId },
          });

          if (user && user.plan !== "PREMIUM") {
            await db.user.update({
              where: { id: user.id },
              data: { plan: "PREMIUM" },
            });

            console.log(`✅ User ${user.id} subscription activated`);
          }
        }
        break;
      }

      default:
        console.log(`ℹ️ Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error(`❌ Error handling webhook:`, error);
    return NextResponse.json(
      { error: "Webhook handler failed", details: error },
      { status: 500 },
    );
  }
}
