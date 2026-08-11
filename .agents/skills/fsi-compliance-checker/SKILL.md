---
name: fsi-compliance-checker
description: Verified Stripe checkout compliance, payment intent validation, and financial security auditing playbooks.
---

# FSI & Stripe Compliance Playbook

## Principles
1. **Server-Side Price Authority**: Never trust client-provided product prices, totals, or discount calculations. Always re-calculate totals server-side against an authoritative product catalog or database.
2. **Cryptographic Webhook Validation**: Always extract and verify the raw body payload and header signature (`stripe-signature`) against the environment secret (`STRIPE_WEBHOOK_SECRET`) before processing checkout events.
3. **Idempotency & Error Handling**: Return 400 Bad Request for failed signature verification and log errors cleanly without leaking sensitive payload data.
