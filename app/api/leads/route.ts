import { NextRequest, NextResponse } from 'next/server';
import { createLead } from '@/lib/firestore/leads';
import { sendAdminLeadNotification, sendUserConfirmationEmail } from '@/lib/email/mailer';

// In-memory rate limiting map for edge/node runtime (5 attempts per IP per hour)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const limitWindow = 60 * 60 * 1000; // 1 hour
  const maxRequests = 5;

  const current = rateLimitMap.get(ip);
  if (!current || now > current.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + limitWindow });
    return true;
  }

  if (current.count >= maxRequests) {
    return false;
  }

  current.count += 1;
  return true;
}

export async function POST(req: NextRequest) {
  try {
    // 0. Rate limiting check
    const clientIp = req.headers.get('x-forwarded-for')?.split(',')[0] || req.headers.get('x-real-ip') || 'unknown-ip';
    if (clientIp !== 'unknown-ip' && !checkRateLimit(clientIp)) {
      return NextResponse.json(
        { error: 'Too many requests from this IP address. Please try again in an hour.' },
        { status: 429 }
      );
    }

    const body = await req.json();
    
    const { name, email, phone, location, interests, source, recaptchaToken } = body;

    // 1. Verify reCAPTCHA token first to protect the endpoint from bots
    if (!recaptchaToken) {
      return NextResponse.json(
        { error: 'Security token is missing. Please try again.' },
        { status: 400 }
      );
    }


    const secretKey = process.env.RECAPTCHA_SECRET_KEY;
    if (!secretKey) {
      console.error('CRITICAL: RECAPTCHA_SECRET_KEY is not configured in environment variables.');
      return NextResponse.json(
        { error: 'Server configuration error. Please try again later.' },
        { status: 500 }
      );
    }

    try {
      const verifyResponse = await fetch('https://www.google.com/recaptcha/api/siteverify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `secret=${secretKey}&response=${recaptchaToken}`,
      });

      const verifyData = await verifyResponse.json();

      // Check if reCAPTCHA verification was successful and score is high enough (threshold: 0.5)
      if (!verifyData.success || (verifyData.score !== undefined && verifyData.score < 0.5)) {
        console.warn(`reCAPTCHA Verification Failed. Success: ${verifyData.success}, Score: ${verifyData.score}`);
        return NextResponse.json(
          { error: 'Security check failed. Potential automated traffic detected.' },
          { status: 403 } // Forbidden
        );
      }
    } catch (verifyError) {
      console.error('reCAPTCHA siteverify request failed:', verifyError);
      // Fall through or throw depending on how strict you want to be
      return NextResponse.json(
        { error: 'Security validation server unreachable. Please try again.' },
        { status: 502 }
      );
    }

    // 2. Validate user fields
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== 'string' || !emailRegex.test(email.trim())) {
      return NextResponse.json(
        { error: 'A valid email address is required.' },
        { status: 400 }
      );
    }

    const isNewsletterOnly = source === 'formula-newsletter' || source === 'newsletter-footer' || (!location && !name);

    const validatedName = name && typeof name === 'string' && name.trim().length >= 2
      ? name.trim()
      : isNewsletterOnly
      ? 'Corner Athlete'
      : '';

    if (!isNewsletterOnly && (!name || typeof name !== 'string' || name.trim().length < 2)) {
      return NextResponse.json(
        { error: 'Name must be at least 2 characters long.' },
        { status: 400 }
      );
    }

    const validatedLocation = location && typeof location === 'object' && location.city && location.country
      ? { city: location.city.trim(), country: location.country.trim() }
      : { city: 'Global', country: 'Worldwide' };

    if (!isNewsletterOnly && (!location || typeof location !== 'object' || !location.city?.trim() || !location.country?.trim())) {
      return NextResponse.json(
        { error: 'Location (city and country) is required.' },
        { status: 400 }
      );
    }

    const validatedInterests = interests && typeof interests === 'object'
      ? {
          freeSamples: !!interests.freeSamples,
          launchDiscounts: !!interests.launchDiscounts,
          productUpdates: interests.productUpdates !== false,
        }
      : {
          freeSamples: false,
          launchDiscounts: false,
          productUpdates: true,
        };

    // 3. Submit lead to database layer
    const leadId = await createLead({
      name: validatedName,
      email,
      phone: phone ? phone.trim() : undefined,
      location: validatedLocation,
      interests: validatedInterests,
      source: source || 'landing-page',
    });

    // 4. Send email notifications (await so serverless function waits before ending)
    try {
      await Promise.all([
        sendAdminLeadNotification({ name, email, phone, location, interests }),
        sendUserConfirmationEmail(name, email),
      ]);
    } catch (emailError) {
      console.error('Email notification failed (lead was still saved):', emailError);
    }

    return NextResponse.json(
      { success: true, message: 'Thank you! You have been signed up for early access.', leadId },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Lead API Endpoint Error:', error);
    
    if (error.message.includes('already registered')) {
      return NextResponse.json(
        { error: error.message },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: error.message || 'Server error, please try again later.' },
      { status: 500 }
    );
  }
}
