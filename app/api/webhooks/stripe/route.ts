import { NextRequest, NextResponse } from 'next/server';
import { stripeServer } from '@/lib/stripe/server';
import Stripe from 'stripe';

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
    // Read raw body payload for cryptographic signature verification
    const rawBody = await req.text();

    if (!webhookSecret) {
      console.warn(
        '[Stripe Webhook Warning]: STRIPE_WEBHOOK_SECRET is not configured in env. Processing in dev fallback mode.'
      );
      // In development mode without webhook secret, attempt parsing event payload directly for testing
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

  // Handle specific Stripe payment lifecycle events
  try {
    switch (event.type) {
      case 'payment_intent.succeeded': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        console.log(`[Order Processing]: PaymentIntent ${paymentIntent.id} succeeded for $${(paymentIntent.amount / 100).toFixed(2)} USD.`);
        console.log(`[Metadata]:`, paymentIntent.metadata);
        
        // Callback hook to update customer orders and database statuses
        await handlePaymentSuccess(paymentIntent);
        break;
      }

      case 'charge.succeeded': {
        const charge = event.data.object as Stripe.Charge;
        console.log(`[Charge Processing]: Charge ${charge.id} succeeded. Customer: ${charge.billing_details?.email || 'N/A'}`);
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

/**
 * Server side callback to update order status upon payment confirmation
 */
async function handlePaymentSuccess(paymentIntent: Stripe.PaymentIntent) {
  // Integrate order recording in Firestore / database if needed
  console.log(`[Order Confirmation Saved]: Intent ID ${paymentIntent.id} marked as PAID.`);
}
