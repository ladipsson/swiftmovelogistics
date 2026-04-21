# SwiftMove Logistics — Website

A modern, responsive multi-page website for **SwiftMove Logistics**, a Nigerian logistics and courier company.

**Live Demo:** Upload to GitHub Pages or any static host.

---

## 📁 Project Structure

```
swiftmove/
├── index.html          # Homepage (hero, services preview, testimonials)
├── services.html       # Full services page with industry cards
├── how-it-works.html   # Process timeline, tech features, FAQ
├── coverage.html       # Nigeria coverage map, hub cities, all states
├── pricing.html        # Plans, rate table, add-ons
├── booking.html        # Booking form + parcel tracker
├── css/
│   └── style.css       # Global shared styles
├── js/
│   └── main.js         # Shared JavaScript (nav, modals, animations)
└── README.md
```

---

## 🚀 Getting Started

### Option 1 — GitHub Pages (Recommended)
1. Create a new GitHub repository
2. Upload all files maintaining the folder structure above
3. Go to **Settings → Pages → Source: main branch / root**
4. Your site will be live at `https://yourusername.github.io/swiftmove/`

### Option 2 — Open Locally
Simply open `index.html` in your browser. No build tools required.

### Option 3 — Upload to any Web Host
Upload all files to your hosting provider's `public_html` or `www` folder via FTP/cPanel.

---

## 🎨 Brand Guidelines Applied

| Element | Value |
|---------|-------|
| Primary Blue | `#0052CC` |
| Bright Orange | `#FF6B00` |
| White | `#FFFFFF` |
| Accent Gray | `#F3F4F6` |
| Heading Font | Poppins (700–900) |
| Body Font | Open Sans (400–600) |

---

## 📄 Pages Overview

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Hero with live tracking card, services preview, how it works, testimonials, partners |
| Services | `services.html` | 6 full service cards with features, SLA metrics, industries served |
| How It Works | `how-it-works.html` | 4-step timeline, technology section, FAQ accordion |
| Coverage | `coverage.html` | Interactive SVG Nigeria map, 3 hub city details, all 36 states by zone |
| Pricing | `pricing.html` | 3 plan cards, route rate table, add-on services |
| Book / Track | `booking.html` | Full booking form with cost estimator, live parcel tracker |

---

## ✨ Features

- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Shared CSS + JS across all pages (no duplication)
- ✅ Animated SVG Nigeria coverage map
- ✅ Real-time-style parcel tracking UI
- ✅ Smart booking form with cost estimator
- ✅ FAQ accordion on How It Works page
- ✅ Sticky nav with active page highlighting
- ✅ Scroll-triggered fade-in animations
- ✅ Nigerian payment integrations referenced (Paystack, Flutterwave, USSD)
- ✅ Zero dependencies — pure HTML, CSS, JavaScript

---

## 🔧 Customization

### Update contact details
Search for `0800-SWIFTMOVE` and `hello@swiftmovelogistics.ng` across all HTML files and replace with real details.

### Add real tracking API
In `booking.html`, replace the `trackParcel()` function body with a real API call to your tracking backend.

### Add real payment
Replace the payment method section in `booking.html` with actual Paystack or Flutterwave inline payment integration.

### Update pricing
Edit the rates in `pricing.html` (rate table) and the `updateEstimate()` function in `booking.html`.

---

## 🏗️ Built With

- **HTML5** — semantic structure
- **CSS3** — custom properties, grid, flexbox, animations
- **Vanilla JavaScript** — no frameworks, no build step
- **Google Fonts** — Poppins + Open Sans

---

## 📞 SwiftMove Contact (Placeholder)

- **Phone:** 0800-SWIFTMOVE
- **Email:** hello@swiftmovelogistics.ng
- **WhatsApp:** +234 801 234 5678
- **Address:** 7 Logistics Way, Ikeja, Lagos State, Nigeria

---

*Built by CraftSynq — build, grow, and engage.*
