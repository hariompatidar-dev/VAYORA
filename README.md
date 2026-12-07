# VAYORA — Discover The World Your Way

# Vayora — Discover the World Your Way

A premium, editorial-style travel discovery and booking **frontend demo** built with React, Vite and Tailwind CSS. Vayora brings destination discovery, curated tour packages, hotel and flight search experiences, trip planning and travel inspiration together in one responsive interface.

> **Project scope:** Vayora is a frontend-only project. It uses local/mock data and browser-side interactions to demonstrate the user experience. It does not connect to a production backend, live travel inventory, payment gateway or email service.

<!-- Add project screenshots under docs/screenshots/ and uncomment the image below. -->
<!-- ![Vayora homepage](docs/screenshots/homepage.png) -->

---

## Table of contents

- [Overview](#overview)
- [Features](#features)
- [Technology stack](#technology-stack)
- [Design direction](#design-direction)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Frontend data and persistence](#frontend-data-and-persistence)
- [Project limitations](#project-limitations)
- [Future improvements](#future-improvements)

## Overview

Vayora is designed around a simple idea: travel planning should feel inspiring, clear and considered. The interface pairs cinematic destination photography with an understated visual system, editorial typography and focused page layouts.

The project includes dedicated experiences for exploring destinations and journeys, comparing sample stays and flights, reviewing travel inspiration, and viewing a day-by-day itinerary. It also includes demo account screens and an administrative workspace.

🌐 **Live Demo:** https://hariompatidar-dev.github.io/VAYORA/


## Features

### Travel discovery

- **Homepage:** Cinematic landing page with destination discovery entry points and a trip-finder interface.
- **Destinations:** Destination catalogue with search, categories and filters.
- **Destination details:** Individual destination pages with editorial information, attractions and related travel content.
- **Tour packages:** Curated journey listings with search, filters and sorting.
- **Package details:** Package information, itinerary sections and a frontend booking-preview flow.

### Planning and booking interfaces

- **Hotels:** Hotel search and sample stay listings.
- **Flights:** Flight search and sample fare comparisons.
- **My Itinerary:** A day-by-day sample trip-planning experience.
- **Booking preview:** A frontend-only preview; no real reservation is created.

### Inspiration and support

- **Gallery:** Travel photography collection with image preview interactions.
- **Reviews:** Traveller review content and rating presentation.
- **Contact:** Contact form interface with client-side interaction.
- **Authentication:** Demo login and registration screens.
- **Admin workspace:** Frontend administrative interface using sample information.

> Feature availability and interaction depth may vary by page. All travel inventory, prices, reviews, account states and administrative figures are demonstration data unless explicitly connected to a real service in a future version.

## Technology stack

| Technology | Purpose |
| --- | --- |
| [React](https://react.dev/) `18.3.1` | Component-based user interface |
| [Vite](https://vite.dev/) `6.0.5` | Development server and production build tooling |
| [Tailwind CSS](https://tailwindcss.com/) `3.4.16` | Utility-first styling |
| [React Router](https://reactrouter.com/) `7.18.7` | Client-side page routing |
| [Framer Motion](https://motion.dev/) `11.18.2` | UI transitions and animations |
| [Lucide React](https://lucide.dev/) `0.468.0` | Icons |
| [Recharts](https://recharts.org/) `2.15.0` | Data visualisation in the admin interface |

The versions above reflect the dependencies declared in the project’s `package.json` when this README was prepared.

## Design direction

Vayora uses a calm, premium travel-editorial visual language:

- **Forest green:** `#102F26`
- **Deep charcoal:** `#171D1A`
- **Warm ivory:** `#F7F3EA`
- **Muted gold:** `#D6A354`
- **Beige:** `#E9E1D3`

The homepage owns the full-screen cinematic hero treatment. Internal pages use more focused, page-specific layouts so visitors can understand where they are and what they can do next.

## Project structure

The application follows a feature-oriented structure. Each major area of the product owns its pages, components and data, while shared UI and application concerns live in dedicated directories.

```text
VAYORA/
├── public/
├── src/
│   ├── assets/
│   │   ├── fonts/
│   │   ├── icons/
│   │   └── images/
│   ├── components/
│   │   ├── common/
│   │   └── layout/
│   ├── context/
│   ├── data/
│   ├── features/
│   │   ├── admin/
│   │   ├── auth/
│   │   ├── contact/
│   │   ├── destinations/
│   │   ├── flights/
│   │   ├── gallery/
│   │   ├── home/
│   │   ├── hotels/
│   │   ├── itinerary/
│   │   ├── packages/
│   │   └── reviews/
│   ├── hooks/
│   ├── routes/
│   ├── utils/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

### Architecture notes

- `components/common/` — shared, reusable interface components.
- `components/layout/` — public-site and admin layouts, header and footer.
- `features/` — page-level functionality grouped by product domain.
- `context/` — shared React context, such as authentication/demo session state.
- `data/` — shared static data.
- `hooks/` — reusable custom React hooks.
- `routes/` — route definitions and route guards.
- `utils/` — small reusable helpers, including browser-storage utilities.

## Getting started

### Prerequisites

- Node.js
- npm
- Git (optional, for cloning the repository)

### 1. Clone the repository

Replace `<repository-url>` with the URL of the Vayora GitHub repository after it has been published.

```bash
git clone <repository-url>
cd VAYORA
```

If you already have the project locally, open a terminal in the project root instead.

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite in your browser.

### 4. Create a production build

```bash
npm run build
```

### 5. Preview the production build locally

```bash
npm run preview
```

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Builds the frontend for production in `dist/`. |
| `npm run preview` | Serves the production build locally for preview. |

The current `package.json` does not define dedicated test or lint scripts.

## Frontend data and persistence

Vayora is intentionally implemented without a backend. Its demo experiences rely on frontend mechanisms such as:

- Local JavaScript data modules for destinations, packages, hotels, flights, gallery content and reviews.
- React state and context for interactive interface state.
- Browser storage where persistence is implemented, such as retaining selected demo state between visits.

Browser storage is local to the user’s browser and is not a secure account system or shared database.

## Project limitations

- No backend, database or server-side authentication.
- No live destination, hotel or flight inventory.
- Sample availability, prices, reviews and analytics are illustrative and may not represent current real-world information.
- Booking actions are frontend demonstrations and do not create real reservations.
- No payment processing.
- Contact form submissions are not delivered to an inbox unless a delivery service is integrated separately.
- Demo login and registration must not be treated as production-grade identity or access control.

Do not enter real payment details or rely on the sample information to make travel purchases.

## Future improvements

Potential next steps for evolving the project include:

- Add a production backend and persistent database if the project scope expands beyond a frontend demo.
- Integrate trusted travel inventory providers for real hotel and flight availability.
- Add secure authentication and role-based access control.
- Connect contact submissions to a delivery service.
- Add automated component, route and end-to-end tests.
- Optimise and locally manage production imagery and improve accessibility checks.

---

## Project status

Vayora is a frontend travel-platform project built as a demonstration of a complete multi-page travel discovery and planning experience.

**Brand:** Vayora  
**Tagline:** Discover the World Your Way.
