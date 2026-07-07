import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

// Initialize Stripe (uses placeholder if key is not yet set)
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder', {
  // Using default library version configured in package
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { cartItems, customerEmail } = body;

    // Phase 2 Validation checks
    if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
      return NextResponse.json(
        { error: 'Cannot checkout with an empty cart.' },
        { status: 400 }
      );
    }

    // IMPORTANT SECURITY RULE:
    // In Phase 2, we will fetch product definitions from Firestore by ID 
    // and use the price stored securely on the database. 
    // We NEVER trust pricing or product amounts sent directly from the client.
    
    const lineItems = [];
    
    for (const item of cartItems) {
      // Placeholder data structure:
      // In Phase 2:
      // const product = await getProductById(item.id);
      // if (!product || !product.active) throw new Error('Product not found or inactive');
      
      lineItems.push({
        price_data: {
          currency: 'usd',
          product_data: {
            name: item.name || 'CORNER Hydration + Energy (Pack of 12)',
            description: item.description || 'Electric Neon pre-launch custom hydration formula.',
            images: item.imageUrl ? [item.imageUrl] : [],
          },
          // Mock price in cents ($29.99 for a pack of 12)
          unit_amount: item.priceAmount || 2999, 
        },
        quantity: item.quantity || 1,
      });
    }

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${req.nextUrl.origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.nextUrl.origin}/cart`,
      customer_email: customerEmail || undefined,
      metadata: {
        source: 'landing-page',
        // In Phase 2: store cart item mappings for webhook consumption:
        // cartItemsJson: JSON.stringify(cartItems.map(i => ({ id: i.id, qty: i.quantity })))
      },
      shipping_address_collection: {
        allowed_countries: ['US', 'CA', 'GB', 'ES'],
      },
    });

    // Return the session ID and URL so the client redirect can be initiated
    return NextResponse.json({ 
      id: session.id, 
      url: session.url 
    }, { status: 200 });

  } catch (error: any) {
    console.error('Stripe Checkout Endpoint Error:', error);
    return NextResponse.json(
      { error: error.message || 'An error occurred while preparing your checkout session.' },
      { status: 500 }
    );
  }
}
