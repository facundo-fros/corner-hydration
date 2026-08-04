import nodemailer from 'nodemailer';

// ---------------------------------------------------------------------------
// Transporter — Zoho EU SMTP
// ---------------------------------------------------------------------------
const transporter = nodemailer.createTransport({
  host: (process.env.ZOHO_SMTP_HOST || 'smtp.zoho.eu').trim(),
  port: Number((process.env.ZOHO_SMTP_PORT || '465').trim()),
  secure: true, // SSL on port 465
  auth: {
    user: process.env.ZOHO_SMTP_USER?.trim(),
    pass: process.env.ZOHO_SMTP_PASS?.trim(),
  },
});


// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface LeadEmailData {
  name: string;
  email: string;
  phone?: string;
  location: { city: string; country: string };
  interests: { freeSamples: boolean; launchDiscounts: boolean; productUpdates?: boolean };
}

// ---------------------------------------------------------------------------
// Admin notification email
// ---------------------------------------------------------------------------
function buildAdminEmail(lead: LeadEmailData): string {
  const interestList = [
    lead.interests.freeSamples ? '🎁 Sample opportunities & trial offers' : null,
    lead.interests.launchDiscounts ? '💸 Exclusive launch discounts & early shop access' : null,
    lead.interests.productUpdates ? '📧 Weekly newsletter, product news & updates' : null,
  ]
    .filter(Boolean)
    .join('<br/>');


  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8"/>
      <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      <title>New Early Access Sign-Up</title>
    </head>
    <body style="margin:0;padding:0;background:#0a0a0a;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a0a;padding:40px 20px;">
        <tr><td align="center">
          <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#111;border-radius:16px;overflow:hidden;border:1px solid #222;">
            <!-- Header -->
            <tr>
              <td style="background:#000000;padding:32px 40px;text-align:center;border-bottom:1px solid #222;">
                <img src="cid:logo" alt="CORNER" style="width:120px;height:auto;display:block;margin:0 auto 12px;"/>
                <p style="margin:0;color:#00e5cc;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:2px;">NEW EARLY ACCESS SIGN-UP</p>
              </td>
            </tr>
            <!-- Body -->
            <tr>
              <td style="padding:36px 40px;">
                <p style="color:#aaa;font-size:14px;margin:0 0 24px;">A new lead just signed up on <strong style="color:#00e5cc;">cornerhydration.com</strong></p>
                <table width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="padding:12px 0;border-bottom:1px solid #222;">
                      <span style="color:#666;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Full Name</span><br/>
                      <span style="color:#fff;font-size:16px;font-weight:600;">${lead.name}</span>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 0;border-bottom:1px solid #222;">
                      <span style="color:#666;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Email</span><br/>
                      <a href="mailto:${lead.email}" style="color:#00e5cc;font-size:16px;font-weight:600;text-decoration:none;">${lead.email}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 0;border-bottom:1px solid #222;">
                      <span style="color:#666;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Phone</span><br/>
                      <span style="color:#fff;font-size:16px;">${lead.phone || '&mdash;'}</span>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 0;border-bottom:1px solid #222;">
                      <span style="color:#666;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Location</span><br/>
                      <span style="color:#fff;font-size:16px;">${lead.location.city}, ${lead.location.country}</span>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 0;">
                      <span style="color:#666;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Interested In</span><br/>
                      <span style="color:#fff;font-size:15px;line-height:1.8;">${interestList}</span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <!-- Footer -->
            <tr>
              <td style="background:#0d0d0d;padding:25px 40px;text-align:center;border-top:1px solid #1a1a1a;">
                <p style="color:#888;font-size:12px;margin:0;">CORNER Hydration &middot; cornerhydration.com</p>
              </td>
            </tr>
          </table>
        </td></tr>
      </table>
    </body>
    </html>
  `;
}

// ---------------------------------------------------------------------------
// User confirmation email
// ---------------------------------------------------------------------------
function buildUserConfirmationEmail(name: string): string {
  const firstName = name.split(' ')[0];
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8"/>
      <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      <title>You're on the list &mdash; CORNER Hydration</title>
    </head>
    <body style="margin:0;padding:0;background:#0a0a0a;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a0a;padding:40px 20px;">
        <tr><td align="center">
          <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#111;border-radius:16px;overflow:hidden;border:1px solid #222;">
            <!-- Header -->
            <tr>
              <td style="background:#000000;padding:40px;text-align:center;border-bottom:1px solid #222;">
                <img src="cid:logo" alt="CORNER" style="width:140px;height:auto;display:block;margin:0 auto 12px;"/>
                <p style="margin:0;color:#00e5cc;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:2px;">Premium Energy &amp; Hydration</p>
              </td>
            </tr>
            <!-- Body -->
            <tr>
              <td style="padding:40px;">
                <h2 style="color:#fff;font-size:24px;font-weight:700;margin:0 0 16px;">You're on the list, ${firstName}! 🎉</h2>
                <p style="color:#aaa;font-size:15px;line-height:1.7;margin:0 0 24px;">
                  Welcome to Corner Hydration LTD, where your performance is taken seriously! Join our waiting list for the latest news &amp; offers to our Premium science backed Hydration support.
                </p>
                <div style="background:#1a1a1a;border-radius:12px;padding:24px;margin:0 0 28px;border-left:3px solid #00e5cc;">
                  <p style="color:#fff;font-weight:700;margin:0 0 12px;font-size:15px;">What's coming your way:</p>
                  <p style="color:#aaa;margin:6px 0;font-size:14px;">💸 25% Launch Discount code sent to this email</p>
                  <p style="color:#aaa;margin:6px 0;font-size:14px;">⚡ Exclusive early notifications for flavor drops</p>
                </div>
                <p style="color:#aaa;font-size:13px;line-height:1.6;margin:0;">
                  We're in the final stages of production. Stay close &mdash; we'll be in touch soon.
                </p>
              </td>
            </tr>
            <!-- CTA -->
            <tr>
              <td style="padding:0 40px 40px;text-align:center;">
                <a href="https://cornerhydration.com" style="display:inline-block;background:linear-gradient(135deg,#00e5cc,#00b4d8);color:#00e5cc;font-weight:800;font-size:14px;letter-spacing:1px;text-decoration:none;padding:14px 36px;border-radius:50px;">VISIT OUR SITE</a>
              </td>
            </tr>
            <!-- Footer -->
            <tr>
              <td style="background:#0d0d0d;padding:25px 40px;text-align:center;border-top:1px solid #1a1a1a;">
                <p style="color:#888;font-size:12px;margin:0;">&copy; ${new Date().getFullYear()} CORNER Hydration &middot; <a href="https://cornerhydration.com" style="color:#00e5cc;text-decoration:none;font-weight:600;">cornerhydration.com</a></p>
                <p style="color:#666;font-size:11px;margin:8px 0 0;line-height:1.4;">
                  You're receiving this because you signed up for early access. 
                  <a href="https://cornerhydration.com/unsubscribe?email=\${email}" style="color:#888;text-decoration:underline;">Unsubscribe</a> from these updates.
                </p>
              </td>
            </tr>
          </table>
        </td></tr>
      </table>
    </body>
    </html>
  `;
}

// ---------------------------------------------------------------------------
// Public send functions
// ---------------------------------------------------------------------------

import path from 'path';

/** Sends an internal notification to the CORNER admin inbox */
export async function sendAdminLeadNotification(lead: LeadEmailData): Promise<void> {
  const from = process.env.ZOHO_SMTP_USER; // Zoho is strict: raw email address matches SMTP username
  const to = process.env.ZOHO_NOTIFY_EMAIL || process.env.ZOHO_SMTP_USER;
  const logoPath = path.join(process.cwd(), 'public', 'logo-corner.jpeg');

  await transporter.sendMail({
    from,
    to,
    subject: `New Early Access Sign-Up — ${lead.name} (${lead.location.city}, ${lead.location.country})`,
    html: buildAdminEmail(lead),
    attachments: [
      {
        filename: 'logo-corner.jpeg',
        path: logoPath,
        cid: 'logo',
      },
    ],
  });
}

/** Sends a welcome confirmation email to the new lead */
export async function sendUserConfirmationEmail(name: string, email: string): Promise<void> {
  const from = process.env.ZOHO_SMTP_USER; // Zoho is strict: raw email address matches SMTP username
  const logoPath = path.join(process.cwd(), 'public', 'logo-corner.jpeg');

  await transporter.sendMail({
    from,
    to: email,
    subject: `You're in — CORNER early access confirmed`,
    html: buildUserConfirmationEmail(name),
    attachments: [
      {
        filename: 'logo-corner.jpeg',
        path: logoPath,
        cid: 'logo',
      },
    ],
  });
}
