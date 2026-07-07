import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createOrder } from '@/lib/firestore/orders';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder', {});
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

// Stripe requires the raw body to construct and verify the webhook event signature
export async function POST(req: NextRequest) {
  try {
    const body = await req.text();
    const signature = req.headers.get('stripe-signature');

    if (!signature) {
      return NextResponse.json(
        { error: 'Missing stripe-signature header.' },
        { status: 400 }
      );
    }

    let event: Stripe.Event;

    try {
      // In development, if webhookSecret is the placeholder, we bypass verification 
      // to make manual testing/mocking easier, but issue a strong warning.
      if (!webhookSecret || webhookSecret === 'whsec_placeholder') {
        console.warn('WARNING: Stripe Webhook Secret is not configured. Webhook signature verification bypassed. DO NOT run this in production.');
        event = JSON.parse(body) as Stripe.Event;
      } else {
        event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
      }
    } catch (err: any) {
      console.error(`Stripe Webhook Signature Verification Failed: ${err.message}`);
      return NextResponse.json(
        { error: `Webhook Signature Verification Failed: ${err.message}` },
        { status: 400 }
      );
    }

    // Process the event
    console.log(`Stripe Webhook Event Received: ${event.type}`);

    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as any;
        
        console.log(`Stripe checkout.session.completed for session ID: ${session.id}`);

        // Phase 2: Retrieve metadata and shipping details from checkout session, 
        // create the order document in Firestore, and optionally update customer records.
        try {
          const email = session.customer_details?.email || '';
          const address = session.shipping_details?.address;
          
          // Construct the order structure
          // In Phase 2, parse items stored in metadata:
          // const items = JSON.parse(session.metadata?.items || '[]');
          
          const orderPayload = {
            customerId: session.customer as string || 'guest_customer',
            customerEmail: email,
            items: [
              {
                productId: 'corner_pack_12', // placeholder product ID
                name: 'CORNER Hydration + Energy (Pack of 12)',
                quantity: 1,
                priceAtPurchase: session.amount_total || 2999,
              }
            ],
            totalAmount: session.amount_total || 2999,
            currency: session.currency || 'usd',
            status: 'completed' as const,
            stripeSessionId: session.id,
            shippingAddress: {
              line1: address?.line1 || 'No address line 1',
              line2: address?.line2 || undefined,
              city: address?.city || 'Unknown City',
              state: address?.state || undefined,
              postalCode: address?.postal_code || '00000',
              country: address?.country || 'US',
            }
          };

          // Save order to firestore database
          const orderId = await createOrder(orderPayload);
          console.log(`Firestore Order successfully logged. ID: ${orderId}`);

        } catch (dbError) {
          console.error('Error writing order details to Firestore on Stripe success webhook:', dbError);
          // Return a 500 status so Stripe knows the webhook processing failed and will retry
          return NextResponse.json(
            { error: 'Webhook processed by Stripe but failed to save order to database.' },
            { status: 500 }
          );
        }
        break;
      }

      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        console.warn(`Payment failed for Intent ID: ${paymentIntent.id}. Reason: ${paymentIntent.last_payment_error?.message}`);
        // Phase 2: Mark order as failed in database if matching session is found
        break;
      }

      default:
        // Other events can be handled here (e.g. refund requests, subscription updates)
        console.log(`Unhandled Stripe event type: ${event.type}`);
    }

    // Return a 200 to Stripe to acknowledge receipt of the event
    return NextResponse.json({ received: true }, { status: 200 });

  } catch (error: any) {
    console.error('Webhook route error:', error);
    return NextResponse.json(
      { error: 'Internal server error processing webhook.' },
      { status: 500 }
    );
  }
}
