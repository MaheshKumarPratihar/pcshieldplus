# Continuation context

Created 28 November 2026. The user requested a new PHP antivirus website inspired by supplied screenshots and initially used a temporary working name, then requested **pcshieldplus** on 29 November 2026. They plan to modify it later.

## Current state

The site is local at http://127.0.0.1:3107/, served by Docker container `pcshieldplus-php-preview`, using PHP 8.5. The bind mount is read-only inside Docker, so edit this workspace to update the preview. The user supplied https://github.com/MaheshKumarPratihar/pcshieldplus and authorized uploading this project. The PHP project is pushed to its `main` branch; `origin` tracks that repository. No domain or hosting deployment has been created for this project.

## Design

Original ink-blue, white, warm neutral and violet visual direction. Large sans-serif headings mix with italic Georgia. Original generated lifestyle photography is stored locally. Native CSS product artwork uses brand names as text, not copied packaging. Supplied screenshots were references; their layouts, testimonials and badges were not copied.

## Scope

Six product families across Bitdefender, McAfee, ESET and AVG. Server-rendered filters and search; product pages; up-to-three comparison; localStorage shortlist and text export; three guides; informational pages. Manufacturer links give exact pricing and licence terms. No payment flow, licence inventory, customer accounts, backend mail or scanning service. The questions form downloads a local note and explicitly states that nothing is sent.

The commercial model, actual seller offers, contact destination, fulfilment and domain remain unconfirmed. Add these only when supplied or requested. Existing printer sites are separate and must remain untouched.

## Files and validation

`app/data.php` is the catalogue and guide source. `app/bootstrap.php` contains shared HTML. `public/assets/style.css` and `site.js` contain styling and browser interactions. `router.php` serves local routes while protecting private paths.

PHP lint passed; JavaScript syntax passed; `scripts/check-site.py` passed 19 page scenarios and 32 local references plus filters and boundary cases. Browser checks covered the desktop homepage/catalogue, saving across navigation, comparison, mobile navigation and mobile layout. No browser console errors were observed. The comparison table intentionally scrolls horizontally on small screens.

Read `README.md` for commands and the private-app hosting layout. Recheck product sources when changing claims. The source image and generation prompt are documented in `design/image-prompts.md`.

## Rename

On 29 November 2026, the user renamed the project and repository to `pcshieldplus`. The local directory, Git remote, website branding, downloads and skill name use this name. Historical image-generation prompt text is retained unchanged. Browser storage keys retain the original namespace to preserve existing saved selections.
