# CORNER™ Web Architecture & 3D Interaction Blueprint (All 5 Developer Prompts - v3)

### Critical Architecture Fix: The Single Global Canvas Principle
During implementation, a common error is having two separate 3D canisters (e.g., a static mock-up inside the Hero section, and a moving background canister). To achieve a top-tier visual flow, there must be **exactly one** `<ThreeProductCanvas />` component instantiated on the entire page. It must sit in a top-level, viewport-fixed layout wrapper (`-z-10`). The Hero section should *never* instantiate its own 3D canvas or mesh. Instead, the Hero component renders a simple, invisible structural grid box—an **"Invisible Spatial Anchor"**—designed to reserve layout space on desktop. On initial page mount, GSAP locks the single global canister's camera/mesh to overlay this anchor perfectly, before smoothly floating and rotating it as the user scrolls.

This document contains the complete set of 5 highly structured, sequential prompts designed to be copied and pasted directly into your **Antigravity IDE**. These prompts leverage your installed design, usability, and optimization skills to generate professional, high-taste code for the CORNER™ landing page.

---

## Prompt 1: The Seamless Dark-Theme Layout Skeleton
**Copy and paste this into Antigravity to build your page layout and establish the continuous dark visual system.**

```text
Act as a senior frontend engineer and UI designer using the `@ckw-design` and `deterministic-design` skillsets. 

Build a responsive Next.js (App Router, TypeScript, Tailwind CSS) landing page skeleton for CORNER™ that utilizes a single, unified, continuous Performance Black (#0B0B0B) background across all sections. Overwrite any guidelines suggesting alternating light/dark backgrounds; we want a seamless, dark, highly immersive visual flow.

Key Structure & Design Instructions:
1. Base Layout: Ensure the global HTML and body have a background of #0B0B0B and are set to hide overflow-x. Enforce 0px border-radius (perfectly sharp, angular edges) across all interactive elements, hover cards, and buttons to look highly clinical and premium.
2. Typography: Register Montserrat Bold for all uppercase headers (#FFFFFF) and Inter for all body copy (Muted light grey #D6D6D6 on dark surfaces).
3. Section Flow (A single scrollable page of transparent overlays):
   - Hero Section: Transparent backdrop. Features a left-aligned, high-impact headline ("BUILT BETWEEN ROUNDS") in Montserrat Bold, and a clean secondary button (transparent background, white border). On the right, leave a completely empty, transparent structural element: `<div id="3d-hero-anchor" className="w-full h-[50vh] md:h-full opacity-0 pointer-events-none"></div>` to act as an Invisible Spatial Anchor. Do NOT render any canvas, Three.js components, or secondary 3D meshes inside this Hero component.
   - Clinical Science Section: A 3-column minimalist layout displaying our science-backed clinical icons: Precision Hydration (droplet), Optimal Electrolytes (atomic), and Performance Recovery (shield). Use Steel Grey (#2A2A2A) for the subtle, sharp-edged card borders with no solid backgrounds.
   - Dynamic Flavor Showcase: Section that displays our two current launch flavors: "Watermelon & Mint" and "Blue Raspberry". Hovering over a flavor text block should trigger an on-hover border-color shift matching the flavor accent (#39B54A for Watermelon, #007BFF for Blue Raspberry).
   - Early Access Newsletter Signup: Center a high-contrast container with a minimal input field and our sharp-edged primary button in Corner Blue (#00AEEF) that says "JOIN THE TEAM". Include a small on-brand caption: "Winning is Done Between Rounds."
4. Layout Spacing: Use extreme white space (Tailwind py-32 or py-48) to give each text overlay room to breathe as the user scrolls, allowing the background 3D model to command full attention.
```

---

## Prompt 2: The React Three Fiber WebGL Canvas Boilerplate
**Copy and paste this into Antigravity to build the 3D viewport where your physical tin models will live.**

```text
Act as a WebGL developer using the `@ckw-design` and `deterministic-design` skillsets. 

Write a high-performance React Three Fiber (R3F) Canvas component (`components/ThreeProductCanvas.tsx`) designed to render a realistic, interactive 3D model of our premium physical black electrolyte tin.

Requirements:
1. Environment & Setup (Single Canvas Paradigm):
   - Set up the Canvas container to be full-viewport (`fixed inset-0 -z-10 pointer-events-none`). This must be the ONLY `<ThreeProductCanvas />` on the entire page.
   - Use a React `useRef` or native DOM measurements (`getBoundingClientRect()`) to track the position of the `#3d-hero-anchor` element in the Hero section, ensuring the 3D viewport scales the cylinder mesh to sit perfectly centered within that anchor's layout boundaries on initial page mount (Scroll: 0).
   - Configure a responsive Camera (`fov: 45`, with near/far adjustments) and realistic lighting: an ambientLight (intensity: 0.15), a high-intensity directionalLight to cast sharp clinical shadows, and a subtle pointLight with a glowing, low-intensity blue color map to mimic stadium spotlight reflections.
2. The 3D Canister Mesh:
   - Create a clean 3D cylinder mesh mimicking the high-end physical packaging (tall, bold black cylindrical design with a sharp matte-black cap).
   - Implement realistic material properties using <meshPhysicalMaterial />: set roughness to 0.6 (for a clean matte-black look), metalness to 0.2, and clearcoat to 0.1.
3. Interactive Flavor Texture Overlays:
   - Structure a state manager that dynamically swaps the cylinder's active texture/label map.
   - Map a horizontal band around the middle of the canister. Under state "watermelon", this band should render in Watermelon Green (#39B54A). Under state "blue-raspberry", the band shifts to Blue (#007BFF).
4. Physical Tin Brand Accents:
   - On the face of the cylinder mesh, map the main CORNER brand logo (featuring the white bridge mark and the text "CORNER HYDRATION").
   - Include placeholders on the model texture for our three circular clinical science icons and the "Informed Sport" drug-testing seal on the back of the tin.
```

---

## Prompt 3: The Interactive GSAP Scroll Animation Timeline
**Copy and paste this into Antigravity once your layout and 3D canvas are running, to link the physical tin to the user's scroll position.**

```text
Act as a senior motion designer using the `taste-skill` standards for premium GSAP motion and ScrollTrigger choreography.

Create a GSAP timeline in your Next.js home page (`app/page.tsx`) that links the scrolling position of the transparent DOM overlays directly to the properties of the `<ThreeProductCanvas />` model.

The movement must feel incredibly heavy, precise, and physical—fitting for an elite combat sports brand. Choreograph the scroll timeline across these exact thresholds:
1. Frame 1 (Hero Anchor Lock - Scroll: 0% to 20%):
   - Position: Read the coordinates of `#3d-hero-anchor` on viewport mount, and set the GSAP timeline to lock the 3D canister's scale and center directly to this box.
   - Animation: The canister floats with a subtle, physical floating motion inside this zone.
   - Easing: Apply smooth scroll scrubbing so there are no visual jumps when scrolling starts.
2. Frame 2 (The Science Reveal - Scroll: 20% to 50%):
   - Trigger: As the user scrolls into the Clinical Science Section.
   - Movement: The 3D canister moves to the left-center of the screen, scaling up by 1.2x.
   - Rotation: Rotate the canister exactly 180 degrees on the Y-axis. This pivot is designed to reveal the back panel—focusing the user's eyes on our "Informed Sport" testing seal and our clinical nutrition facts.
3. Frame 3 (The Flavor Select - Scroll: 50% to 80%):
   - Trigger: Entering the Dynamic Flavor Showcase.
   - Movement: The canister shifts to the center of the screen and angles downward, showcasing the lid. Below it, four sharp-edged grid panels representing the flavors appear.
   - Interaction: Connect this state to the flavor text hover cards. When a user hovers over "Blue Raspberry", trigger a GSAP texture swap on the canister mesh and shift the background radial CSS glow behind the canvas from green to blue.
4. Frame 4 (The Join-Team Exit - Scroll: 80% to 100%):
   - Trigger: Reaching the Early Access form.
   - Movement: The canister scales down slightly, rotates back to face the front, and settles into position directly beside or behind the email input form, gently bobbing on an idle sine-wave.
```

---

## Prompt 4: The Round Tracker & Ring Corner Visual Elements
**Copy and paste this into Antigravity to implement the scroll-linked "Active Round" navigation tracker and structural ring ropes.**

```text
Act as a senior frontend engineer and creative developer using the `@ckw-design` and `deterministic-design` skillsets.

Implement a scroll-linked "Active Round" navigation tracker and a high-contrast viewport frame to bring the "boxing ring corner" theme onto our continuous Performance Black (#0B0B0B) website.

Requirements:
1. Viewport Corner Brackets:
   - Create a global overlay component that renders tiny, sharp, L-shaped 1px border brackets in the absolute 4 corners of the browser viewport (top-left, top-right, bottom-left, bottom-right). 
   - Use Pure White (#FFFFFF) with a low opacity (opacity-20) for a highly minimal, clinical look.

2. Fixed "Active Round" Tracker (Navigation):
   - Position a fixed navigation element in the bottom-left or top-right of the viewport (`fixed z-50 pointer-events-none`).
   - Use Montserrat Bold for the typography. It should display:
     - "RD 1 // THE APEX" (When scrolling between 0% - 25% of the page)
     - "RD 2 // THE CLINICAL EDGE" (Between 25% - 50%)
     - "RD 3 // THE FLAVOURS" (Between 50% - 75%)
     - "RD 4 // THE BELL" (Between 75% - 100%)
   - Ensure the transition between active rounds is handled with a crisp, non-blurry vertical slide or quick fade-in, keeping in line with premium design standards.

3. Background Threejs Spotlight Adjustments:
   - In our `<ThreeProductCanvas />` element, configure a high-intensity spotlight (`spotLight`) directed from top-center-left down onto the canister.
   - Adjust the light parameters to throw a hard, clinical shadow onto a subtle grid helper (`gridHelper`) on the floor, simulating the high-contrast drama of a professional fighting ring.
```

---

## Prompt 5: The Dynamic Flavor Hover Transition
**Copy and paste this into Antigravity to build the interactive hover mechanics and connect them directly to your UI and WebGL Canvas.**

```text
Act as a senior creative technologist and motion developer using the `@ckw-design` and `deterministic-design` skillsets.

Implement the interactive flavor card hover states, background radial glow transitions, and WebGL spotlight interactions for our two launch flavors: "Watermelon & Mint" (#39B54A) and "Blue Raspberry" (#007BFF).

Requirements:
1. Flavor Selection UI:
   - Create two side-by-side transparent cards for our flavors. Enforce a strict 0px border-radius (perfectly sharp, clinical edges) and an extremely thin 1px border (#2A2A2A) on both.
   - Use Montserrat Bold for the uppercase flavor names ("WATERMELON & MINT", "BLUE RASPBERRY") and Inter for the short, clean benefit copy underneath ("Precision clinical hydration built to sustain power between rounds.").
   - On hover, animate the card's border color to its respective flavor color (#39B54A for Watermelon, #007BFF for Blue Raspberry) over 0.3 seconds using CSS transitions or GSAP, and make the text glow with a subtle, low-opacity drop-shadow matching the accent.

2. Background Ambient Aura (CSS Radial Gradient):
   - Behind our fixed sticky WebGL container, place an absolute-positioned container with a CSS radial gradient center-aligned to the 3D canister: `bg-[radial-gradient(circle,_var(--glow-color)_0%,_transparent_60%)]`.
   - Set the initial CSS variable `--glow-color` to transparent or a very low-opacity white.
   - When the user hovers over a flavor card, trigger a GSAP tween that smoothly interpolates `--glow-color` to #39B54A (at 0.08 opacity) or #007BFF (at 0.08 opacity).

3. WebGL Canvas Interaction Bridge:
   - Expose an active flavor state hook (`activeFlavor`, `setActiveFlavor`) on the landing page, and pass it as a prop to your `<ThreeProductCanvas />`.
   - Inside the 3D Canvas, write a useEffect hook that watches `activeFlavor` and tweens the intensity and color of a rim point-light (`pointLight`) using GSAP. If "watermelon", shift the light color to #39B54A. If "blue-raspberry", shift it to #007BFF.
```
Prompt 6: Secure Stripe & PayPal Server-Side Route (Payment Intents & Webhooks)
Copy and paste this into Antigravity to build bulletproof payment route setups and secure Webhook systems.

Act as a senior security engineer and backend developer using the `fsi-compliance-checker` and `production-audit` security skillsets.

Develop a highly secure, Next.js server-side API Router for managing Stripe Payment Intents and validating webhook signature responses.

Requirements:
1. Bulletproof Server-Side Price Lookup:
   - Create a secure POST route `/api/checkout/create-intent` that expects only `items` (an array of product `{ id, quantity }`) from the client.
   - NEVER trust prices sent from the browser client. Define a read-only server-side database config mapping our product IDs to true price cents (e.g., Watermelon & Mint = 4500 cents).
   - Compute the subtotal, taxes, and shipping on the server-side, and then initiate `stripe.paymentIntents.create()` with the secure server-computed total.

2. Webhook Signature Verification Endpoint:
   - Create a POST route `/api/webhooks/stripe` that captures the raw request buffer to handle Stripe checkout events.
   - Enforce cryptographic verification: retrieve the Stripe signature header `stripe-signature` and verify it against our server's `STRIPE_WEBHOOK_SECRET` using `stripe.webhooks.constructEvent()`.
   - Implement structured logging and route errors gracefully (return a strict 400 Bad Request on invalid signatures). On success (`charge.succeeded` or `payment_intent.succeeded`), trigger a callback to update customer orders and database statuses.

3. Secure Content Security Policy (CSP) Headers:
   - Modify the Next.js `next.config.js` or `middleware.ts` to add a strict Content Security Policy. Enforce that frame-src and script-src directives only allow executions from Stripe (`https://js.stripe.com`) and PayPal (`https://www.paypal.com`), preventing malicious third-party script injections.
Prompt 7: Premium 0px Slide-out Cart Drawer & Checkouts (Client UI & Global State)
Copy and paste this into Antigravity to build the clean, sharp-edged e-commerce client UI and state manager.

Act as a senior frontend engineer and UI architect using the `@ckw-design`, `deterministic-design`, and `agent-skills` frameworks.

Construct a beautiful, highly responsive, slide-out Cart Drawer component (`components/CartDrawer.tsx`) and Checkout modal matching the premium, high-contrast, combat-athlete brand aesthetic of CORNER™.

Requirements:
1. Global Cart State Management:
   - Use Zustand (with localstorage middleware persistence) to manage cart state, including actions for: `addItem` (merging duplicate flavors), `removeItem`, `updateQuantity`, and `clearCart`.
   - Prevent stock errors: Cap maximum item quantities dynamically based on active stock constants.

2. Immersive Slide-out UI Structure:
   - Build a flyout drawer that slides out from the right-hand viewport boundary when the cart icon is clicked.
   - Background & Borders: Use a solid Performance Black (#0B0B0B) backdrop with an extremely thin 1px Steel Grey (#2A2A2A) left-border. Keep borders strictly sharp with 0px border-radius on all elements.
   - Text & Aesthetics: Heading in Montserrat Bold ("YOUR GEAR // CHOOSE YOUR ROUNDS"), item listings in Inter. Underneath the price totals, add an athletic trust banner: \"INFORMED SPORT CERTIFIED // DRUG-TESTED & CLINICAL\" alongside our science icons.

3. Interactive Stripe Elements Form:
   - Within the checkout state, embed a Stripe Elements wrapper styled using Stripe's custom appearance API to fit our dark theme perfectly (Background: #0B0B0B, Text: #FFFFFF, Primary Color: #00AEEF, Border Radius: 0px).
   - Use our Corner Blue (#00AEEF) for primary checkout buttons, implementing the hover effect (#0093C7) and disabling input pointers during transaction processing.