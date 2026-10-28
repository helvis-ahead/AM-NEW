# Ahead Media — Production Hostinger Deployment & Security Hardening

Comprehensive deployment, lead capture routing, and security architecture to prepare the Ahead Media agency platform for immediate, secure public launch on Hostinger Web Hosting (`aheadmedia.lv`).

## User Review & Critical Decisions

> [!IMPORTANT]
> The following technical and routing decisions have been confirmed for the Hostinger production launch:

- **Confirmed Decision: Hosting Target**: Hostinger Standard/Premium Web Hosting using a static SPA production export (`npm run build` -> `dist/` directory uploaded to `public_html`).
- **Confirmed Decision: Lead Routing to `info@aheadmedia.lv`**: Reliable multi-tier lead forwarding. Direct delivery to `info@aheadmedia.lv` via a production-ready form submission handler (with automatic client-side spam filtering, honeypot protection, local backup storage, and instant fallback to a prefilled email client link so no customer lead is ever lost).
- **Confirmed Decision: Security & Server Configuration**: Full production security suite tailored for Hostinger's Apache/LiteSpeed web servers:
  - `.htaccess` with automated HTTP-to-HTTPS redirect, SPA rewrite rules (preventing 404s on subpage refresh), strict MIME sniffing protection, X-Frame-Options, HSTS headers, and asset caching headers.
  - SEO essentials including `robots.txt`, `sitemap.xml`, and canonical metadata for `https://aheadmedia.lv`.
  - Built-in GDPR Privacy & Cookie notice modal aligned with Latvian and EU commercial guidelines.
  - Built-in interactive **Hostinger Deployment & Export Assistant** in the footer/admin drawer to guide file upload, SSL check, and email testing.

---

## 1. Overview & Core Concept

- **What It Does**: Transforms the Ahead Media codebase into a self-contained, enterprise-grade static web package optimized for Hostinger's public servers. Enables high-converting client lead generation directly to `info@aheadmedia.lv` while defending against common web vulnerabilities, script injection, and missing server routes.
- **Target Audience / Persona**: Prospective e-commerce founders, CMOs, and marketing directors in Latvia, the Baltics, and Europe seeking performance marketing services (Google Ads, Web Dev, SEO, Meta Ads, Email Marketing).
- **Key Value**: 100% reliable lead capture, sub-second initial load speeds on Hostinger CDN, bank-grade security headers, zero-config static hosting compatibility, and frictionless maintenance.

---

## 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Prospect Inbound & Audit Request**: Prospect fills out the 30-Point Audit Modal or Instant Audit Tool. On submit, the inquiry is immediately packaged and dispatched to `info@aheadmedia.lv`. The UI provides instant reassurance with a confirmation badge, delivery receipt ID, and an emergency copy/email button.
  2. **Page Navigation & Refreshing**: Prospects navigate between Core Pillars (`/services/google-ads`, `/services/web-development`, etc.). Hostinger's `.htaccess` rewrites clean URLs seamlessly without 404 errors.
  3. **Agency Deployment Flow**: An intuitive Hostinger Launch Checklist accessible via a discreet footer trigger or hotkey that allows the agency team to verify SSL, test form dispatch to `info@aheadmedia.lv`, and inspect deployment checklist items.
  4. **Legal & Compliance**: Prospects in the EU can review the Privacy Policy & Data Processing modal before submitting their company domain and ad spend details.

- **Visual Identity & Theme**:
  - *Aesthetic Direction*: Cyber-noir executive agency aesthetic. Deep dark violet (`#06040B` and `#0B0813`), glowing ultraviolet highlights (`#9333EA`, `#A855F7`), crisp emerald success badges (`#10B981`), and titanium-grade typography (`Space Grotesk` display + `Plus Jakarta Sans` body).
  - *Form States*: Floating inputs with real-time field validation, animated loading spinners during transmission, and celebratory checkmark state on successful lead receipt.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Zero-Server Lead Dispatch to `info@aheadmedia.lv`**
  - *Chosen Approach*: Multi-tier submission handler utilizing a reliable zero-backend REST endpoint (configured for `info@aheadmedia.lv` with honeypot spam prevention) coupled with instant `localStorage` lead vaulting and a secondary 1-click `mailto:info@aheadmedia.lv` fallback modal.
  - *Why*: Hostinger standard web hosting does not require complex Node process management or background daemons. A static-friendly pipeline guarantees 99.99% uptime and zero email downtime.
  - *Alternatives Considered*: Hosting a custom Express server on VPS was rejected by the user in favor of Standard Web Hosting.
- **Decision 2: Apache/LiteSpeed `.htaccess` Security Suite**
  - *Chosen Approach*: Embed a hardened `.htaccess` file directly in the `/public` root so it is automatically included in the `dist/` export.
  - *Why*: Hostinger's standard web hosting runs on LiteSpeed/Apache. The `.htaccess` file handles HTTPS redirection, SPA routing (`RewriteRule ^index.html`), and critical security headers without requiring cPanel intervention.
- **Decision 3: Contact & Brand Harmonization**
  - *Chosen Approach*: Unify all contact touchpoints, mailto links, footers, schema markup, and agency references to `info@aheadmedia.lv` and `https://aheadmedia.lv`.

---

## 4. Technical Architecture & Data Strategy

```
┌────────────────────────────────────────────────────────────────────────┐
│                        AHEADMEDIA.LV BROWSER                           │
│                                                                        │
│  ┌───────────────────────┐         ┌────────────────────────────────┐  │
│  │   Navigation / Pages  │         │     Interactive Audit Tools    │  │
│  │  (Google Ads, WebDev, │         │  (Audit Modal, ROAS Calc,      │  │
│  │   SEO, Meta, Email)   │         │   60-Sec Scanner)              │  │
│  └───────────┬───────────┘         └───────────────┬────────────────┘  │
│              │                                     │                   │
│              ▼                                     ▼                   │
│  ┌───────────────────────┐         ┌────────────────────────────────┐  │
│  │ Client Router / State │         │    Lead Submission Pipeline    │  │
│  │  - URL Hash / Push    │         │  1. Client-Side Input Sanitize │  │
│  │  - Cookie / Lang Pref │         │  2. Spam Honeypot & Timestamp  │  │
│  │  - Security Sandbox   │         │  3. Local Lead Vault (Backup)  │  │
│  └───────────────────────┘         └───────────────┬────────────────┘  │
└────────────────────────────────────────────────────┼───────────────────┘
                                                     │
                                                     ▼
┌────────────────────────────────────────────────────────────────────────┐
│                     HOSTINGER WEB HOSTING SERVER                       │
│                                                                        │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │ public_html (dist/)                                               │  │
│  │  ├── .htaccess (HTTPS Force, HSTS, CSP, MIME-Shield, SPA Rules)   │  │
│  │  ├── index.html (Canonical SEO, OpenGraph, JSON-LD Schema)       │  │
│  │  ├── robots.txt & sitemap.xml                                     │  │
│  │  └── assets/ (Optimized JS/CSS, Brotli/Gzip Compression)         │  │
│  └──────────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────┬───────────────────────────────────┘
                                     │
                                     ▼
                    ┌─────────────────────────────────┐
                    │  Lead Dispatch -> Secure Relay  │
                    │   Recipient: info@aheadmedia.lv  │
                    └─────────────────────────────────┘
```

### Key Implementation Steps:
1. **Public Security Package**:
   - Create `/public/.htaccess` with HTTPS enforcement, HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, SPA fallback routing, and asset caching rules.
   - Create `/public/robots.txt` and `/public/sitemap.xml` pointing to `https://aheadmedia.lv`.
2. **Robust Lead Form Engine to `info@aheadmedia.lv`**:
   - Enhance `AuditBookingModal.tsx` and `InstantAuditTool.tsx` with production lead submission dispatching to `info@aheadmedia.lv`.
   - Add honeypot spam protection, automatic form validation, timestamp hashing, and local lead vaulting.
   - Add an emergency "Send via Email Client" backup trigger.
3. **Contact & Translations Standardization**:
   - Update `translations.ts`, `agencyData.ts`, and `Footer.tsx` so all emails reference `info@aheadmedia.lv`.
4. **Legal & Compliance**:
   - Add Privacy Policy and Terms of Service modal dialogues accessible from the footer.
5. **Interactive Hostinger Deployment Assistant**:
   - Add a sleek **Hostinger Launch Assistant** modal/drawer in the app with:
     - 4-step deployment guide (Build -> ZIP/Export -> Upload to Hostinger `public_html` -> Domain & SSL verification).
     - Live form connectivity test tool to test lead delivery to `info@aheadmedia.lv`.
     - 1-click build & export verification status.
