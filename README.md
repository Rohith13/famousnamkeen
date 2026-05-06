# Famous Namkeen — Home Page

Premium D2C eCommerce frontend for **Famous Namkeen** — an authentic, GI-tagged Ratlami sev brand from Ratlam, Madhya Pradesh.

Built by Revora Labs.

---

## 📁 Folder Structure

```
famous-namkeen/
├── index.html          # Main HTML file (home page)
├── css/
│   └── main.css        # All styles — design tokens, components, responsive
├── js/
│   └── main.js         # Interactivity — nav, cart, newsletter, announcements
├── assets/             # Drop images here (product shots, heritage photos)
└── README.md
```

---

## 🚀 Quick Start (in VS Code)

1. Open the `famous-namkeen/` folder in VS Code: `File → Open Folder…`
2. Install the **Live Server** extension by Ritwick Dey (if you don't already have it).
3. Right-click `index.html` → **Open with Live Server**.
4. The site opens in your browser at `http://127.0.0.1:5500`.

Alternatively, just double-click `index.html` to open it directly in any browser — no build step, no dependencies.

---

## 🎨 Design System

All design tokens live at the top of `css/main.css` as CSS variables. Edit them in one place to retheme the entire site:

```css
--ink: #0E1A3A;          /* Deep navy from package header */
--gold: #C9A24A;         /* Gold trim */
--maroon: #6A1818;       /* Laung / Ratlami panel */
--terracotta: #B84A28;   /* Garlic Sev panel */
--cream: #F5EFE3;        /* Marble background */
```

### Typography
- **Display:** Cormorant Garamond (headlines, product names)
- **Eyebrow:** Cinzel (uppercase labels, nav, wordmark)
- **Script:** Allura (taglines, accents)
- **Body:** Manrope (paragraphs, UI)

All four loaded from Google Fonts in `index.html`.

---

## 🧩 Sections in `index.html`

The HTML is organized top-to-bottom and clearly commented:

1. Announcement Bar
2. Header / Navigation
3. Hero Section (with package mockups + GI badge)
4. Trust Bar
5. Signature Collection (3 product cards)
6. Heritage Story
7. The Craft (4-step process)
8. Testimonial
9. Footer

---

## ⚙️ JavaScript Features

In `js/main.js`:

| Feature | What it does |
|---------|--------------|
| Announcement rotation | Auto-cycles three messages every 6 seconds |
| Newsletter form | Validates email, captures signups (TODO: integrate backend) |
| Toast notifications | Brand-styled success / error alerts |
| Smooth scroll | Anchor links scroll smoothly with header offset |
| Cart state | In-memory cart with add/remove/count (replace with Shopify Storefront API in production) |
| Product card clicks | Add to cart with toast confirmation |

---

## 🔌 Next Steps — Shopify Integration

This frontend is the design layer only. For full eCommerce:

1. **Set up Shopify** with the three SKUs (Ratlami Sev, Laung Sev, Garlic Sev).
2. **Connect Storefront API** — replace the in-memory `cart` object in `js/main.js` with Shopify Storefront API calls.
3. **Configure Razorpay** as the payment gateway in Shopify.
4. **Set up Shiprocket / Delhivery** for pan-India shipping.
5. **GST:** HSN code 21069099 → 5% GST on namkeen.

See `FAMOUS_NAMKEEN_LOVABLE_PROMPT.md` (separate doc) for the full build brief if you're using Lovable instead of hand-coding the rest of the site.

---

## 📦 Production Checklist

Before going live:

- [ ] Replace placeholder product images in CSS-rendered packages with real SKU photos
- [ ] Add real FSSAI license number in footer
- [ ] Add favicon (mortar-and-pestle SVG → favicon.ico)
- [ ] Add Open Graph image for social sharing
- [ ] Configure Google Analytics 4 / Meta Pixel
- [ ] Add Schema.org `Product` + `Organization` markup
- [ ] Test on real mobile devices (not just devtools emulator)
- [ ] Run Lighthouse audit — target 90+ on all metrics

---

## 🎯 Brand Promise

> *"The original Ratlami sev, shipped from where it was born — with the GI tag to prove it."*

Every design and content decision flows from this line.

---

Made with ❤️ in Hyderabad for Famous Namkeen, Ratlam.
