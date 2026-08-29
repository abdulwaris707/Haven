# HAVEN — Luxury Architectural Property Marketplace & Publication

> **"Find a place worth calling home."**

HAVEN is a production-quality, editorial real-estate marketplace and architectural publication. Inspired by high-end design magazines (*Architectural Digest*, *Kinfolk*, *Frame Magazine*) and modern digital products, HAVEN prioritizes **Photography, Typography, and Generous Whitespace** over heavy UI chrome.

![HAVEN Platform Preview](https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80)

---

## 🎨 Visual Philosophy & Creative Direction

HAVEN challenges typical real-estate portal aesthetics by eliminating heavy container shadows, rounded SaaS buttons, and loud gradient badges.

- **Organic Neutral Palette**:
  - **Light Theme**: Warm Architectural Neutral (`#F4F2ED`), Charcoal Primary (`#171717`), Earth Muted (`#66635D`), Hairline Borders (`#D9D5CD`), and Restrained Deep Sage Accent (`#46584B`).
  - **Dark Editorial Theme**: Deep Architectural Charcoal (`#171715`, `#24231F`, `#F1EEE8`, `#96938C`).
- **High-Contrast Serif & Tabular Typography**:
  - **Display Serif**: `Cormorant Garamond` for headlines, brand wordmark, and property titles.
  - **Tabular UI Sans-Serif**: `Plus Jakarta Sans` with `font-variant-numeric: tabular-nums` for crisp property price tags and navigation.
- **Hairline Dividers & Hairline Borders**: `1px solid #D9D5CD` creating visual structure without clutter.

---

## ✨ Features & Functionality

### 1. Interactive Residences Discovery & Split Map (`properties.html`)
- **Dual View Layout**: Split-screen listing view synchronized with an interactive **Leaflet.js** map.
- **Custom Price Tag Pins**: Map pins render minimal price pills (`PKR 18.5 Crore`) that scale and highlight on hover.
- **Live BUY / RENT Segment Switcher**: Instant filter toggle (`FOR SALE` | `FOR RENT` | `ALL PROPERTIES`).
- **Live Autocomplete Search**: Real-time city and neighborhood location search dropdown engine.
- **Multi-Criteria Filter Drawer**: Filter by location, property type (Villa, House, Penthouse, Plot, Commercial), bedrooms, and sorting rules (Featured, Price Low/High, Sq Ft, Newest).

### 2. Architectural Property Details (`property.html`)
- **Asymmetrical Photo Gallery**: Hero photo paired with side gallery slices and interactive full-screen lightbox.
- **Oversized Display Specs**: Tabular prices, hairline room specification rows, and feature tags.
- **Integrated Mortgage Financial Calculator**: Real-time payment calculator with sliders for down payment %, interest rate, and tenure.
- **Private Viewing Booking Modal**: Integrated viewing inquiry form saving requests to LocalStorage.
- **Interactive Location Map**: Property coordinate pinpointing using Leaflet.js.

### 3. Dedicated Seller Experience (`sell.html`)
- **Advisory Representation Portal**: 4-step process breakdown (`01 VALUATION`, `02 MARKETING`, `03 QUALIFIED BUYERS`, `04 CLOSING`).
- **Instant Market Valuation Estimator**: Interactive calculator estimating property value based on city and total square footage.
- **Luxury Listing Submission Engine**: Form allowing property owners to list residences directly to HAVEN with live price formatting and LocalStorage persistence.

### 4. High-Fashion Advisors Directory (`agents.html` & `agent.html`)
- **Asymmetrical Hero & Spotlight**: Featured Advisor visual highlight with client testimonials.
- **Specialty Category Tabs**: Filter advisors by specialty (`LUXURY RESIDENTIAL`, `COMMERCIAL`, `INVESTMENT`, `PENTHOUSES & URBAN`, `SUBURBAN VILLAS`).
- **4:5 Aspect-Ratio Portraits**: Rectangular editorial portrait cards with smooth translucent hover overlays.
- **Individual Advisor Portfolios**: Detailed agent bio, phone/email contact triggers, client reviews, and active property portfolio listings.

### 5. HAVEN Journal Magazine (`journal.html`)
- **Editorial Cover Feature**: Lead architectural story spotlight with issue metadata (`ISSUE 04 • AUTUMN 2026`).
- **Category Filter Tabs**: Filter essays by `ARCHITECTURE`, `MARKET ADVISORY`, `DESIGN CULTURE`, `INTERIORS`, and `HERITAGE`.
- **Full Article Reader Modal**: Full-screen magazine reader formatted with drop caps, pull quotes, photo credits, and author attributions.

### 6. User Experience & Account Management
- **Property Comparison Engine**: Select up to 3 properties to open a side-by-side spec comparison table modal.
- **Saved Favorites Collection (`saved.html`)**: Instant heart toggles synced with header badge count.
- **Viewing Requests Dashboard (`inquiries.html`)**: Track scheduled viewing status (`Pending`, `Confirmed`, `Completed`).
- **Account & Dark Mode Toggle (`account.html`)**: Persistent theme switching and user preference controls.

---

## 🛠️ Technology Stack

- **Core**: HTML5, Vanilla JavaScript ES6+
- **Styling**: Vanilla CSS3 (Custom CSS Custom Properties, Flexbox, Grid, Media Queries)
- **Map Engine**: Leaflet.js + OpenStreetMap / CartoDB Voyager & Dark Tiles
- **Iconography**: Lucide Icons
- **Typography**: Google Fonts (*Cormorant Garamond* & *Plus Jakarta Sans*)
- **State Management**: Browser `LocalStorage` (No backend required)

*Strictly zero external UI frameworks (No React, Vue, Tailwind, or Bootstrap).*

---

## 📁 Directory Structure

```text
Haven/
├── index.html            # Editorial Homepage & Showcase
├── properties.html       # Discovery Split View & Leaflet Map
├── property.html         # Property Details & Mortgage Calculator
├── sell.html             # Sell With HAVEN Seller Portal & Estimator
├── agents.html           # Advisors Directory & Specialty Filters
├── agent.html            # Individual Advisor Profile & Portfolio
├── journal.html          # Architectural Magazine & Article Reader
├── saved.html            # Saved Collection Dashboard
├── inquiries.html        # Viewing Requests Dashboard
├── account.html          # User Settings & Theme Preferences
├── css/
│   ├── global.css        # Color Tokens, Cormorant Serif & Tabular Prices
│   ├── components.css    # Header, Buttons, Cards, Modals, Segment Switchers
│   ├── pages.css         # Section Grids, Asymmetrical Layouts, Details
│   └── responsive.css    # Responsive Breakpoints (390px - 1920px)
└── js/
    ├── data.js           # Mock Dataset (42 Properties, 8 Agents, 6 Essays)
    ├── utils.js          # PKR Currency Formatter, Dates, Toast Manager
    ├── storage.js        # LocalStorage State Wrapper
    ├── components.js     # Header, Footer, Cards, Search Modal Generator
    ├── search.js         # Autocomplete & Multi-Filter Search Engine
    ├── map.js            # Leaflet Map Engine & Custom Pins
    ├── favorites.js      # Favorites State Manager
    ├── compare.js        # Comparison Manager & Modal Table
    ├── app.js            # Global Observer & Scroll Reveals
    ├── properties.js     # Discovery Page Controller
    ├── property.js       # Detail Page Controller
    ├── agents.js         # Advisors Page Controller
    ├── inquiries.js      # Inquiries Dashboard Controller
    └── account.js        # Account Settings Controller
```

---

## 🚀 Getting Started

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/abdulwaris707/Haven.git
   cd Haven
   ```

2. **Run Locally**:
   Serve the directory using any static HTTP server (e.g. Python or Node live-server):
   ```bash
   # Using Python
   python -m http.server 3000

   # Or using Node npx
   npx serve .
   ```

3. **Open in Browser**:
   Navigate to `http://localhost:3000` in your web browser.

---

## 📄 License

This project is created for portfolio demonstration purposes. All rights reserved.
