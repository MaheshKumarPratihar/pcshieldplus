# ClearHarbor Security

Original PHP security-software catalogue, built as a starting point for later changes. Uses native PHP, CSS and JavaScript with no package installation or database.

## Preview

Open http://127.0.0.1:3107/ while the `clearharbor-php-preview` Docker container is running.

With PHP installed, run from this directory:

```sh
php -S 127.0.0.1:3107 -t public router.php
```

With Docker:

```sh
docker run --rm --name clearharbor-php-preview -p 127.0.0.1:3107:8080 -v "$PWD:/site:ro" -w /site php:8.5-cli-alpine php -S 0.0.0.0:8080 -t public router.php
```

## Included

- Responsive homepage and device/priority finder.
- Six products with search, brand/platform/priority filters and sorting.
- Product details and comparison of up to three products.
- Browser-local saved shortlist with text export.
- Three buying and activation guides.
- About, privacy, terms and questions pages.
- A local note download form; it does not send messages.

This version is a catalogue. Payments, licence fulfilment, accounts and email delivery are not implemented. Manufacturer pages supply exact prices and subscription terms.

## Editing

- Product and guide data: `app/data.php`.
- Shared navigation, footer and cards: `app/bootstrap.php`.
- Page content: `public/` PHP files.
- Design: `public/assets/style.css`.
- Shortlist, comparison and menu: `public/assets/site.js`.

The shortlist and comparison use localStorage on the current browser and device. No analytics or third-party scripts are included.

## Checks

With the server running:

```sh
python3 scripts/check-site.py
node --check public/assets/site.js
```

The route checker covers 19 page scenarios, 32 local references, catalogue filters, malformed query input, output escaping, missing routes and private paths. PHP lint and desktop/mobile browser checks also passed during creation.

## Hosting structure

Use `public/` as the document root. Keep `app/` outside it, as its sibling. For shared hosting, copy the **contents** of `public/` into `public_html/` and place `app/` alongside `public_html/`. Do not expose the full project as the document root. Apache settings are in `public/.htaccess`; `router.php` is only for the local PHP development server. No production deployment has been performed.

See `ANTIGRAVITY_CONTEXT.md` for continuation context and `SOURCES.md` for product references.
