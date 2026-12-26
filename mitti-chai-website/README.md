# MITTI & CHAI — Multi-page website

A responsive chai storefront built with plain HTML, CSS and JavaScript. The inner pages reuse the same visual system, navigation, footer and demo shopping bag as the home page.

## Pages

- `index.html` — Home page with automatic four-image hero slider, story teaser, blends, brand promise, offer, reviews and newsletter.
- `shop.html` — All blends with category filters.
- `product.html?product=masala` — Dynamic product detail page. Supported IDs: `masala`, `kahwa`, `elaichi`, `tulsi`.
- `about.html` — Our story and brand promise.
- `contact.html` — Contact form that prepares an email draft.
- `faq.html` — FAQs, shipping and returns notes.

## Run locally

1. Extract the ZIP folder.
2. Keep all HTML files, `style.css`, `script.js` and the `assets/` folder together.
3. Open `index.html` in a browser. No build step is required.

## What works

- Shared responsive navigation across every page.
- Product collection filters on the shop page.
- Dynamic product detail content based on the `product` query parameter.
- Product add-to-bag buttons on home, shop and product detail pages.
- Slide-in cart with quantity controls, remove actions, subtotal and `localStorage` persistence.
- Order enquiry and contact form create pre-filled email drafts; they do not take payment or submit to a server.
- Newsletter validates the address and creates an email draft; it does not automatically subscribe the visitor to a mailing list.
- Automatic four-photo home-page hero slideshow with manual controls and pause/play.
- Customer review carousel on the home page.
- FAQ accordions using native HTML details elements.
- Local SVG image fallbacks when remote photographs cannot load.

## Before publishing

- Replace `hello@mittiandchai.in` in `script.js` and page markup with the real brand inbox if needed.
- Connect a mailing-list provider or backend for automatic newsletter collection.
- Connect a payment/checkout provider for online payments. The current cart is a front-end demo and order enquiry flow only.
- Replace sample testimonials with verified customer reviews.
- Confirm product names, prices, weights, ingredients, stock, shipping and returns information.
- Add real social profile URLs when available.
- The photography and Google Fonts load from external services when internet is available. Local SVG illustrations are used as image fallbacks.

## Folder structure

```text
mitti-chai-website/
├── index.html
├── shop.html
├── product.html
├── about.html
├── contact.html
├── faq.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── favicon.svg
    ├── hero-fallback.svg
    ├── story-fallback.svg
    ├── masala-fallback.svg
    ├── kahwa-fallback.svg
    ├── elaichi-fallback.svg
    ├── tulsi-fallback.svg
    ├── offer-fallback.svg
    └── avatar-fallback.svg
```
