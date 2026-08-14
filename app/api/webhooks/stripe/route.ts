import { NextRequest, NextResponse } from 'next/server';
import { stripeServer } from '@/lib/stripe/server';
import Stripe from 'stripe';
import { saveOrderFromStripeCheckout } from '@/lib/firestore/orders';

export async function POST(req: NextRequest) {
  const signature = req.headers.get('stripe-signature');
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature) {
    console.error('[Stripe Webhook Error]: Missing stripe-signature header.');
    return NextResponse.json(
      { error: 'Missing stripe-signature header' },
      { status: 400 }
    );
  }

  let event: Stripe.Event;

  try {
    const rawBody = await req.text();

    if (!webhookSecret) {
      console.warn(
        '[Stripe Webhook Warning]: STRIPE_WEBHOOK_SECRET is not configured in env. Processing in dev fallback mode.'
      );
      event = JSON.parse(rawBody) as Stripe.Event;
    } else {
      event = stripeServer.webhooks.constructEvent(rawBody, signature, webhookSecret);
    }
  } catch (err: any) {
    console.error(`[Stripe Webhook Verification Error]: ${err.message}`);
    return NextResponse.json(
      { error: `Webhook signature verification failed: ${err.message}` },
      { status: 400 }
    );
  }

  console.log(`[Stripe Webhook Received]: Event type ${event.type} [ID: ${event.id}]`);

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as any;
        console.log(`[Order Processing]: Checkout Session ${session.id} completed.`);

        const customerDetails = session.customer_details || {};
        const shippingDetails = session.shipping_details || {};
        const shippingAddress = shippingDetails.address || customerDetails.address || {};
        const metadata = session.metadata || {};

        let items: any[] = [];
        if (metadata.itemsJson) {
          try {
            items = JSON.parse(metadata.itemsJson);
          } catch {
            items = [];
          }
        }

        if (items.length === 0) {
          items = [
            {
              productId: metadata.productId || 'corner-hydration-formula',
              name: metadata.productName || 'CORNER™ Hydration Formula',
              flavor: metadata.flavor || 'Blue Raspberry',
              quantity: parseInt(metadata.quantity || '1', 10),
              unitPriceCents: session.amount_subtotal || session.amount_total || 4500,
              lineTotalCents: session.amount_subtotal || session.amount_total || 4500,
            },
          ];
        }

        const shippingCostCents = session.shipping_cost?.amount_total || 0;
        const subtotalCents = session.amount_subtotal || (session.amount_total - shippingCostCents);

        const orderId = await saveOrderFromStripeCheckout({
          sessionId: session.id,
          paymentIntentId: session.payment_intent as string,
          customerId: session.customer as string,
          purchaserName: customerDetails.name || shippingDetails.name || 'Valued Purchaser',
          purchaserEmail: customerDetails.email || '',
          purchaserPhone: customerDetails.phone || shippingDetails.phone || undefined,
          shippingAddress: {
            line1: shippingAddress.line1 || 'Primary Address',
            line2: shippingAddress.line2 || undefined,
            city: shippingAddress.city || 'City',
            state: shippingAddress.state || undefined,
            postalCode: shippingAddress.postal_code || '00000',
            country: shippingAddress.country || 'GB',
          },
          items,
          subtotalCents,
          deliveryPriceCents: shippingCostCents,
          deliveryMethod: session.shipping_cost?.shipping_rate ? 'Stripe Shipping' : (shippingCostCents === 0 ? 'Free Launch Shipping' : 'Standard Shipping'),
          taxCents: session.total_details?.amount_tax || 0,
          totalAmountCents: session.amount_total || (subtotalCents + shippingCostCents),
          currency: session.currency || 'gbp',
          source: metadata.source || 'stripe-checkout',
        });

        console.log(`[Firestore Order Confirmation Saved]: Order ID ${orderId} created.`);
        break;
      }

      case 'payment_intent.succeeded': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        console.log(`[Order Processing]: PaymentIntent ${paymentIntent.id} succeeded for $${(paymentIntent.amount / 100).toFixed(2)} USD.`);
        break;
      }

      case 'payment_intent.payment_failed': {
        const failedIntent = event.data.object as Stripe.PaymentIntent;
        console.error(`[Payment Failed]: PaymentIntent ${failedIntent.id} failed. Reason: ${failedIntent.last_payment_error?.message}`);
        break;
      }

      default:
        console.log(`[Stripe Webhook]: Unhandled event type ${event.type}`);
    }

    return NextResponse.json({ received: true, eventId: event.id });
  } catch (error: any) {
    console.error('[Stripe Webhook Execution Error]:', error);
    return NextResponse.json(
      { error: 'Webhook handler processing error' },
      { status: 500 }
    );
  }
}
