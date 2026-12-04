# Vayora

Discover the world your way. Vayora is a frontend-only travel booking experience built with React, Vite, Tailwind CSS, React Router DOM, Lucide React, Framer Motion, and Recharts.

## Getting started

```sh
npm install
npm run dev
```

The current slice includes the responsive homepage, shared navigation and footer, brand tokens, and a client-side trip enquiry form. The enquiry form uses React state; it does not send data to a backend.

## Architecture

- `src/components/common` contains reusable UI such as the brand mark.
- `src/components/layout` contains the shared website shell and a separate admin shell.
- `src/features` owns feature-specific pages, components, and mock data. The homepage and destination card data are separated into their own modules.
- `src/context` contains shared auth demo state; local trip finder state stays local to its feature.
- `src/hooks` and `src/utils` contain the localStorage hook and storage helpers.
- `src/data` contains app-wide navigation configuration, and `src/routes` contains route configuration and the protected-route guard.
- `src/assets` is reserved for local images, fonts, and icons.

The feature folders are set up for `auth`, `destinations`, `packages`, `hotels`, `flights`, `itinerary`, `gallery`, `reviews`, `contact`, and `admin`. The Destinations page itself has not been added yet.

## Scripts

- `npm run dev` — start the Vite development server
- `npm run build` — create the static production bundle in `dist/`
- `npm run preview` — preview the built frontend
