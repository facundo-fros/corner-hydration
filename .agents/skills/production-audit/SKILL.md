---
name: production-audit
description: Security auditing, Content Security Policy enforcement, API validation, and production readiness playbooks.
---

# Production Security Audit & API Validation Playbook

## Principles
1. **Content Security Policy (CSP)**:
   - Restrict `frame-src` and `script-src` to trusted payment gateways (`https://js.stripe.com`, `https://www.paypal.com`).
   - Block unsafe inline scripts and unknown third-party origin executions.
2. **API Endpoint Hardening**:
   - Strictly validate incoming JSON request structures.
   - Enforce server-side authority over all financial, catalog, and inventory calculations.
   - Prevent unauthorized data leakage in HTTP error responses.
