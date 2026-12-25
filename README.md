<div align="center">
  <img src="assets/logo.svg" width="88" height="88" alt="FITZ logo">
  <h1>FITZ</h1>
  <p><strong>One membership, every club.</strong><br>
  A production-ready Django 5.2 platform for multi-club gyms — public website, Content Studio, Email Studio, Banner Studio, commerce, media CDN and a full staff console.</p>
  <p>
    <img alt="version: 1.0.0" src="assets/badges/version.svg">
    <img alt="django: 5.2" src="assets/badges/django.svg">
    <img alt="python: 3.11 - 3.14" src="assets/badges/python.svg">
    <img alt="tests: 685 passing" src="assets/badges/tests.svg">
    <img alt="locales: 6 incl. RTL" src="assets/badges/locales.svg">
    <img alt="license: commercial" src="assets/badges/license.svg">
  </p>
  <p>
    <a href="https://demo-fitz.dakidarts.com"><strong>Live demo</strong></a> &nbsp;·&nbsp;
    <a href="https://fitz.dakidarts.com"><strong>Documentation</strong></a> &nbsp;·&nbsp;
    <a href="https://dakidarts.com/shop/fitz"><strong>Buy FITZ</strong></a>
  </p>
</div>

<a href="https://demo-fitz.dakidarts.com"><img src="assets/shots/home.png" alt="FITZ public home page - video hero, programs, classes, clubs and pricing"></a>

## Overview

FITZ is a complete, rebrandable Django platform for a multi-club gym business: a public website (programs, schedule, coaches, clubs, pricing, shop, journal and projects), a three-pane Content Studio, a full-screen Email Studio and Banner Studio, a `/space/` staff console, commerce with paid memberships, support, first-party analytics and a media library ready for S3 + CloudFront with CDN-only delivery.

Nothing buyer-facing is hardcoded: brand name, logo, favicon, contacts, socials, menus, colours, fonts and legal copy live in **Space → Settings** (`SiteSettings` / `ThemeSettings`) and re-theme the public site, console, auth pages and emails instantly. Six languages ship with hand-written catalogues, including Arabic RTL.

## Screenshots

<table>
<tr><td width="50%" valign="top"><a href="https://fitz.dakidarts.com/features.html"><img src="assets/shots/studio.png" alt="Content Studio - Section rail, true device preview, theme and SEO tools, and the schema-driven inspector." width="100%"></a><br><strong>Content Studio</strong> — <sub>Sections, library, theme, SEO and settings rail with a true device preview.</sub></td><td width="50%" valign="top"><a href="https://fitz.dakidarts.com/features.html"><img src="assets/shots/studio-seo.png" alt="Studio SEO - SEO and sharing panel with Google and social previews, counters and canonical validation." width="100%"></a><br><strong>Studio SEO</strong> — <sub>Google and social previews, counters, canonical validation and og:image picker.</sub></td></tr>
<tr><td width="50%" valign="top"><a href="https://fitz.dakidarts.com/features.html"><img src="assets/shots/email-studio.png" alt="Email Studio - Editable transactional and notification templates with live scaled previews." width="100%"></a><br><strong>Email Studio</strong> — <sub>Every app email as an editable template with live scaled previews.</sub></td><td width="50%" valign="top"><a href="https://fitz.dakidarts.com/features.html"><img src="assets/shots/email-editor.png" alt="Email editor - Block-based Email Studio with layers, rich text, media picker and device previews." width="100%"></a><br><strong>Email editor</strong> — <sub>12 block types, media library picker, undo/redo and device previews.</sub></td></tr>
<tr><td width="50%" valign="top"><a href="https://fitz.dakidarts.com/features.html"><img src="assets/shots/banner-studio.png" alt="Banner Studio - Popup, slide-in, image and video templates with live device preview and targeting." width="100%"></a><br><strong>Banner Studio</strong> — <sub>26 popup, slide-in, media and announcement presets with live preview.</sub></td><td width="50%" valign="top"><a href="https://fitz.dakidarts.com/features.html"><img src="assets/shots/media-drawer.png" alt="Media drawer - Metadata, variants, usage telemetry and actions in one scrollable detail drawer." width="100%"></a><br><strong>Media drawer</strong> — <sub>Metadata, variants, usage scan and actions in a telemetry drawer.</sub></td></tr>
<tr><td width="50%" valign="top"><a href="https://fitz.dakidarts.com/features.html"><img src="assets/shots/media-lightbox.png" alt="Media lightbox - Responsive full-image lightbox with zoom, rotate, pan, facts panel and keyboard controls." width="100%"></a><br><strong>Media lightbox</strong> — <sub>Full-image preview with zoom, rotate, pan, keyboard and facts panel.</sub></td><td width="50%" valign="top"><a href="https://fitz.dakidarts.com/features.html"><img src="assets/shots/account.png" alt="Customer account - Profile photo, membership spotlight, attendance, orders, bookings and support." width="100%"></a><br><strong>Customer account</strong> — <sub>Profile photo, membership spotlight, orders, bookings and support.</sub></td></tr>
<tr><td width="50%" valign="top"><a href="https://fitz.dakidarts.com/features.html"><img src="assets/shots/console.png" alt="Studio overview - Traffic, queues, recent orders and activity." width="100%"></a><br><strong>Staff console</strong> — <sub>Traffic, orders, queues, services, media and health with role gates.</sub></td><td width="50%" valign="top"><a href="https://fitz.dakidarts.com/features.html"><img src="assets/shots/product.png" alt="Product page - Product story, at-a-glance facts, price and direct checkout." width="100%"></a><br><strong>Shop and checkout</strong> — <sub>Product galleries, coupons, payments, invoices and digital downloads.</sub></td></tr>
</table>

More captures and a guided tour live in the [feature tour](https://fitz.dakidarts.com/features.html).

## What is inside

- **Content Studio** — three-pane editor with a left rail for Sections, Section library, Theme, SEO & sharing, History and Page settings; live desktop/tablet/mobile preview; schema-driven inspector; drafts, revisions, page locks, presets and autosave. 63 registered sections; every public page is composed from them.
- **Email Studio** — 12 email block types, rich text + HTML source, columns repeater, media library picker and upload, undo/redo, three device previews, starters and live preview cards. All 22 app email events and 12 allauth account emails are seeded as editable system templates with an inline fallback.
- **Banner Studio** — 26 presets for announcement bars, inline promos, popups, slide-ins, image and video banners, footer bands; full-screen builder with layers, live preview, targeting paths, translations, frequency caps, weighted variants and telemetry.
- **Media library + CDN** — telemetry and action drawer (metadata, variants, usage scan, audit activity), responsive full-image lightbox (zoom, rotate, pan, swipe, keyboard, facts panel), duplicate detection and runtime Storage & CDN settings for S3 + CloudFront with write-only secrets and CDN-only serving.
- **Fitness operations** — programs, coaches, clubs, weekly class sessions with capacity telemetry, membership plans, bookings (trial/class/PT/join/tour), FAQs and careers, all wired to notifications and email.
- **Commerce** — shop products, coupons, orders, Stripe / PayPal / Flutterwave / Paystack (signature-verified, idempotent webhooks, replay), refunds, invoices, downloads and product licenses. Membership plans buy through the same pipeline and activate subscribers on fulfilment.
- **Operations** — notifications, support inbox + tickets, menus, taxonomy, redirects, audit log, health checks and first-party analytics.
- **Customer account** — profile photo upload/remove, grouped left navigation, membership spotlight, class credits meter, attendance, orders, bookings, downloads, licenses, support tickets, notifications, privacy export and account deletion.
- **Auth & access** — email accounts with allauth (Google, GitHub, LinkedIn, Apple), MFA/passkeys, role-gated console (owner/admin/staff/editor/customer).
- **Six languages** — English, French, Spanish, German, Portuguese and Arabic (RTL), with hand-written UI catalogues and content translations.

## Editions

| Edition | Licence behaviour | Purpose |
| --- | --- | --- |
| `dakidarts` | LicenseHub enforced — compiled in, no `.env`/console bypass | Sold on dakidarts.com |
| `codester` | No Dakidarts client; Codester marketplace licence applies | Sold on Codester |
| `demo` | Read-only environment (`FITZ_ENV=demo`) | Public preview at demo-fitz.dakidarts.com |

This manual and README document the Codester edition: it ships without the LicenseHub client, activation screen or runtime lock, so every feature works offline under the Codester marketplace licence.

## Quick start

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env            # optional; defaults work for development
python manage.py migrate
python manage.py seed_fitz      # demo content, pages, clubs, templates, owner account
python manage.py runserver 127.0.0.1:8000
python scripts/build_i18n.py    # regenerate the public-site language bundle
```

Open <http://127.0.0.1:8000/> for the site and <http://127.0.0.1:8000/space/> for the console.

| Account | Email | Password | Access |
| --- | --- | --- | --- |
| Owner | `owner@fitz.example.com` | `fitz-owner` | full console + Studio |
| Editor | `editor@fitz.example.com` | `fitz-editor` | dashboard + Studio |
| Member | `client@example.com` | `fitz-client` | customer account |

## Building editions

```bash
python scripts/build_distribution.py --edition all --version 1.0.0
# -> dist/fitz-dakidarts-1.0.0.zip / fitz-codester-1.0.0.zip / fitz-demo-1.0.0.zip
```

## Documentation

| Guide | What it covers |
| --- | --- |
| [Getting started](https://fitz.dakidarts.com/getting-started.html) | First hour with FITZ: sign in, brand the site, edit a page, publish. |
| [Installation](https://fitz.dakidarts.com/installation.html) | Requirements, local setup, first-run checklist. |
| [Configuration](https://fitz.dakidarts.com/configuration.html) | Environment, branding, payments, storage and CDN. |
| [Content Studio](https://fitz.dakidarts.com/content-studio.html) | Blocks, draft/publish pipeline, theme and SEO panels. |
| [Banner Studio](https://fitz.dakidarts.com/banners.html) | Placements, popup and media templates, targeting and telemetry. |
| [Newsletter & email](https://fitz.dakidarts.com/newsletter.html) | Email Studio, templates, campaigns, providers and webhooks. |
| [Commerce](https://fitz.dakidarts.com/commerce.html) | Products, checkout, providers, webhooks and refunds. |
| [Deployment](https://fitz.dakidarts.com/deployment.html) | Production setup, probes, media, backups and scheduled work. |
| [Testing & QA](https://fitz.dakidarts.com/testing.html) | How to run the 685-test suite and what it covers. |

## Testing

```bash
.venv/bin/python manage.py check
.venv/bin/python manage.py makemigrations --check --dry-run
.venv/bin/python manage.py test apps
```

Current source edition: **685 automated tests** covering the public site, CMS draft/publish and SEO, Email Studio, Banner Studio, media drawer/lightbox/storage, commerce and webhooks, fitness operations, roles, i18n and the console.

## Project layout

```
config/            settings, URLs, WSGI/ASGI, locked edition markers
apps/core/         settings/theme/menus/audit/health, seed + backup commands
apps/accounts/     custom user, auth telemetry, customer account
apps/cms/          pages, 63-section registry, renderer, Content Studio, SEO
apps/content/      programs, posts, products, projects, testimonials
apps/fitness/      coaches, clubs, sessions, plans, bookings, jobs, FAQs
apps/commerce/     orders, payments, providers, webhooks, downloads
apps/services/     client-work inquiries, engagements, proposals
apps/newsletter/   subscribers, campaigns, Email Studio, templates, providers
apps/media_library/ assets, folders, variants, drawer, lightbox, S3/CDN settings
apps/taxonomy/ search/ notifications/ banners/ support/ analytics/

apps/dashboard/    /space/ console: navigation, resources, forms, views
templates/         public (Fitz design), dashboard, account, emails
static/site/       Fitz public CSS/JS (built from assets/ + build_i18n.py)
blocks/ widgets/   original HTML-template fragments (visual source)
build.py           original static generator (data source for seed_fitz)
docs/              Markdown manual sources -> documentations/ (own repo)
deploy/            systemd/Nginx/release kits + demo kit (port 8048)
scripts/           build_distribution, build_documentation, capture shots
```

## License

Commercial template. The buyer's licence is defined by the edition purchased (Dakidarts® or Codester). Third-party dependencies keep their own licences.

<sub>This site and README are generated from the FITZ application repository by `scripts/build_documentation.py` and published at https://fitz.dakidarts.com.</sub>
