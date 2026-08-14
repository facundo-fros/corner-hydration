import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { saveOrderFromStripeCheckout, updateOrderStatus } from '@/lib/firestore/orders';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder', {});
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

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
      if (!webhookSecret || webhookSecret === 'whsec_placeholder') {
        console.warn('WARNING: Stripe Webhook Secret not set. Bypass active for dev testing.');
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

    console.log(`[Stripe Webhook] Event Received: ${event.type}`);

    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as any;
        console.log(`[Stripe Webhook] checkout.session.completed for session ID: ${session.id}`);

        try {
          const customerDetails = session.customer_details || {};
          const shippingDetails = session.shipping_details || {};
          const shippingAddress = shippingDetails.address || customerDetails.address || {};
          const metadata = session.metadata || {};

          // Extract line items passed in metadata or retrieve from session
          let items: any[] = [];
          if (metadata.itemsJson) {
            try {
              items = JSON.parse(metadata.itemsJson);
            } catch {
              items = [];
            }
          }

          // Fallback if no items array in metadata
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
          const totalAmountCents = session.amount_total || (subtotalCents + shippingCostCents);

          // Save complete order to Firestore
          const orderId = await saveOrderFromStripeCheckout({
            sessionId: session.id,
            paymentIntentId: session.payment_intent as string,
            customerId: session.customer as string,
            purchaserName: customerDetails.name || shippingDetails.name || 'Valued Purchaser',
            purchaserEmail: customerDetails.email || '',
            purchaserPhone: customerDetails.phone || shippingDetails.phone || undefined,
            shippingAddress: {
              line1: shippingAddress.line1 || 'Primary Address Line',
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
            totalAmountCents,
            currency: session.currency || 'gbp',
            source: metadata.source || 'stripe-checkout',
          });

          console.log(`[Firestore Order Saved] Successfully created order in database. Firestore Order ID: ${orderId}`);
        } catch (dbError) {
          console.error('Error recording completed order in Firestore:', dbError);
          return NextResponse.json(
            { error: 'Failed to write order record to Firestore database.' },
            { status: 500 }
          );
        }
        break;
      }

      case 'payment_intent.succeeded': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        console.log(`[Stripe Webhook] payment_intent.succeeded ID: ${paymentIntent.id}`);
        // Log intent details
        break;
      }

      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        console.warn(`[Stripe Webhook] Payment failed for Intent ID: ${paymentIntent.id}. Reason: ${paymentIntent.last_payment_error?.message}`);
        break;
      }

      default:
        console.log(`[Stripe Webhook] Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true }, { status: 200 });
  } catch (error: any) {
    console.error('Stripe Webhook route error:', error);
    return NextResponse.json(
      { error: 'Internal server error processing webhook.' },
      { status: 500 }
    );
  }
}
