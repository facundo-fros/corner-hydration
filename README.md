# Corner Hydration Pre-Launch MVP

This is a production-grade, highly polished pre-launch landing page built with **Next.js (App Router)** and **TypeScript** for **Corner Hydration**, a new hydration and energy drink brand.

It is structured from the ground up as **Phase 1** of a larger future ecommerce storefront, separating database layers and routing logic cleanly to allow adding product listings, cart state, and Stripe Checkout redirection in **Phase 2**.

---

## Technical Stack & Architecture

- **Framework**: Next.js (App Router)
- **Styling**: Vanilla CSS (Premium dark theme, custom responsive grid, glassmorphism elements, and micro-interactions)
- **Database**: Firestore (Access secured server-side via Firebase Admin SDK)
- **Payment Gateway**: Stripe (Dependencies installed, checkout session & webhook signature verification scaffolded)
- **Icons**: Lucide React (Utility icons)

### Directory Structure

```
app/
  api/
    leads/             # Lead capture POST endpoint (validates and writes to Firestore)
    stripe/
      checkout/        # Placeholder server route for Stripe Checkout session creation
      webhook/         # Placeholder route verifying Stripe event signatures
  globals.css          # Design system variables, responsive utilities, and animations
  layout.tsx           # Global layouts and SEO metadata
  page.tsx             # Home landing page composition
components/            # UI components (Navbar, Hero, BrandTeaser, Benefits, LeadForm, Footer)
lib/
  firebase/            # Firebase Admin SDK server initialization
  firestore/           # Firestore data service layers (leads.ts, products.ts, orders.ts)
  stripe/              # Stripe client helper
types/                 # Unified TypeScript definitions (Lead, Product, Order, Customer)
firestore.rules        # Firestore security rules recommendations
.env.example           # Example local environment variable configurations
```

---

## Getting Started

### 1. Setup Environment Variables

Copy `.env.example` to `.env.local` in the project root:

```bash
cp .env.example .env.local
```

Fill in the credentials provided for Firebase Client config, Firebase Admin SDK, and Stripe.

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the landing page.

### 4. Build Production Bundle

To build and compile for production:

```bash
npm run build
```

---

## Firestore Database Structure

### Collections

1. **`leads`** (Active in Phase 1):
   - `name`: `string` (Full Name)
   - `email`: `string` (Validated email)
   - `phone`: `string | null` (Optional)
   - `location`: `{ city: string, country: string }`
   - `interests`: `{ freeSamples: boolean, launchDiscounts: boolean }`
   - `createdAt`: `string` (ISO Timestamp)
   - `source`: `string` (`"landing-page"`)

2. **`products`** (Scaffolded for Phase 2):
   - `name`: `string`
   - `description`: `string`
   - `price`: `number` (Price in cents)
   - `currency`: `string`
   - `imageUrl`: `string`
   - `features`: `string[]`
   - `active`: `boolean`
   - `stockCount`: `number`

3. **`orders`** (Scaffolded for Phase 2):
   - `customerId`: `string`
   - `customerEmail`: `string`
   - `items`: `Array<{ productId, name, quantity, priceAtPurchase }>`
   - `totalAmount`: `number`
   - `currency`: `string`
   - `status`: `'pending' | 'processing' | 'completed' | 'failed'`
   - `stripeSessionId`: `string`
   - `shippingAddress`: `{ line1, line2, city, state, postalCode, country }`

---

## Webhook & Security Rules Guidance

### Security Strategy

- **Leads Security**: Lead submissions are sent to our server API route `/api/leads`. The client is **never** granted write access directly to the database.
- **Rules (`firestore.rules`)**: The database runs under `allow read, write: if false;` for the `leads` collection. Writes are executed securely using the server-side Firebase Admin SDK, bypassing client rules. This prevents public bots from injecting raw payloads or scraping database entries.

### Stripe Webhook Signature Verification

The webhook placeholder in `app/api/stripe/webhook/route.ts` is configured to read the raw request payload and verify it against `stripe.webhooks.constructEvent` with `STRIPE_WEBHOOK_SECRET` to prevent mock billing events or payment spoofing.

---

## Troubleshooting: `PERMISSION_DENIED` on Lead Submit

If you submit a lead and receive a `500 Internal Server Error` with `PERMISSION_DENIED: Missing or insufficient permissions`, it indicates that the **Firebase Admin SDK Service Account** key configured under `FIREBASE_CLIENT_EMAIL` does not have sufficient IAM roles in your Google Cloud Console.

### Solution

1. Go to the **Google Cloud Console IAM Page** (`https://console.cloud.google.com/iam-admin/iam`).
2. Select your project **corner-hydration**.
3. Find the service account `firebase-adminsdk-fbsvc@corner-hydration.iam.gserviceaccount.com`.
4. Edit its permissions and assign the **Cloud Datastore Owner** or **Firebase Firestore Admin** role.
5. Save, wait 60 seconds, and try submitting the form again.
