# CORNER™ — Interactive 3D Product Experience & Spatial WebGL UX

**Live Interactive Prototype:** https://corner-hydration.vercel.app/

A 0-to-1 interactive e-commerce and brand showcase engineered for **CORNER™**, a clinical hydration system built for combat athletes around the tagline **"Built Between Rounds."**

Designed as a **Pinned Spatial Stage**, the interface translates the structure of a four-round fight (`RD 1` – `RD 4`) into a synchronized 3D WebGL and DOM narrative where vertical scrolling acts as a 1:1 timeline controller.

---

## Visual Identity & HUD Architecture

- **Design System:** Performance Black (`#0B0B0B`) canvas, Pure White (`#FFFFFF`) typography, Steel Grey (`#2A2A2A`) structural hairlines, and Corner Blue (`#00AEEF`) primary accents with sharp `0px` border-radius geometry.
- **Typography:** Bold uppercase `Montserrat` display headings paired with `Inter` technical copy.
- **Fighter HUD Framing:** Viewport framed by L-shaped corner brackets and a persistent **Active Round Tracker** (`RD 1` through `RD 4`) anchored at `z-50`.

---

## Core Technical Architecture

### 1. Scroll-to-Timeline Conversion (`GSAP ScrollTrigger` + `Lenis`)
- Locks a `100vh` (`h-screen overflow-hidden`) stage via `ScrollTrigger` (`pin: true`, `scrub: 1`, `end: "+=400%"`), mapping four screen-heights of virtual scroll distance into a normalized `0%–100%` animation timeline.
- Uses **Lenis** smooth-scroll normalization to eliminate trackpad and browser wheel jitter for 1:1 gesture-to-frame responsiveness.

### 2. Z-Axis Layering & Pointer Isolation
- **WebGL Stage (`z-0`):** A single viewport-fixed `<ThreeProductCanvas />` (`fixed inset-0 pointer-events-none`) renders the 3D product canister continuously behind the interface.
- **Stacked Content Rounds (`z-10`):** All four narrative sections (`#sec-hero`, `#sec-science`, `#sec-flavors`, `#sec-checkout`) occupy the same screen coordinates (`absolute inset-0`), dynamically toggling `pointer-events-auto` only on the active round so hidden layers never intercept clicks.

### 3. Synchronized DOM & 3D Choreography (`GSAP` ↔ `React Three Fiber`)
- **RD 1 — Hero (`0%–25%`):** Canister floats right (`x: 2.5`) alongside the *"BUILT BETWEEN ROUNDS"* hero block.
- **RD 2 — Clinical Science (`25%–50%`):** Canister glides left (`x: -2.5`) and rotates `180°` on the Y-axis to reveal the back nutritional panel and Informed Sport certification while clinical cards fade in on the right.
- **RD 3 — Launch Flavors (`50%–75%`):** Canister shifts right (`x: 2.5`) and completes a `360°` rotation with a downward tilt alongside interactive flavor cards.
- **RD 4 — Early Access (`75%–100%`):** Canister centers (`x: 0`) and scales down (`0.8x`) as the VIP allocation capture form enters focus.

### 4. Real-Time UI-to-WebGL State Bridge
- Hovering over a flavor card in **RD 3** (*Watermelon & Mint* `#39B54A` or *Blue Raspberry* `#007BFF`) updates a shared React state (`activeFlavor`) piped directly into `<ThreeProductCanvas />`.
- Simultaneously transitions the card border accent, updates a CSS radial ambient glow (`--glow-color`), and tweens the Three.js rim `pointLight` and 3D canister label texture in real time.

---

## Tech Stack

- **Framework:** Next.js (App Router), React, TypeScript
- **3D & Motion:** Three.js, React Three Fiber, GSAP (`ScrollTrigger`), Lenis
- **Styling & UI:** Tailwind CSS, Lucide React
- **Showcase Mode:** Frontend validation and interactive toast feedback states for pre-launch waitlist and cart/checkout drawer previews.

---

## Local Development

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build production bundle
npm run build
