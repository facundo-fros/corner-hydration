import { NextRequest, NextResponse } from 'next/server';
import { createLead } from '@/lib/firestore/leads';
import { sendAdminLeadNotification, sendUserConfirmationEmail } from '@/lib/email/mailer';

export async function POST(req: NextRequest) {
  try {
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
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return NextResponse.json(
        { error: 'Name must be at least 2 characters long.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== 'string' || !emailRegex.test(email.trim())) {
      return NextResponse.json(
        { error: 'A valid email address is required.' },
        { status: 400 }
      );
    }

    if (
      !location ||
      typeof location !== 'object' ||
      typeof location.city !== 'string' ||
      typeof location.country !== 'string' ||
      !location.city.trim() ||
      !location.country.trim()
    ) {
      return NextResponse.json(
        { error: 'Location (city and country) is required.' },
        { status: 400 }
      );
    }

    if (
      !interests ||
      typeof interests !== 'object' ||
      (typeof interests.freeSamples !== 'boolean' && typeof interests.launchDiscounts !== 'boolean')
    ) {
      return NextResponse.json(
        { error: 'Please choose at least one pre-launch interest.' },
        { status: 400 }
      );
    }

    // 3. Submit lead to database layer
    const leadId = await createLead({
      name,
      email,
      phone,
      location,
      interests,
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
