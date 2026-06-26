# Airbnb UI Clone

Reference implementation built with Next.js and React.

## Project Scope

This project implements three key pages:

- Home at `/`
- Catalog at `/catalog`
- Room detail at `/rooms/[id]`

The behavior and component architecture follow the project specification documented in [../context.md](../context.md).

## Implemented Features

- Reusable listing card shared between Home and Catalog.
- Real-time search filtering on Home.
- Category filter with active state on Home.
- Catalog sorting by price (ascending and descending).
- Room detail with photo gallery controls (previous/next).
- Host and amenities sections in room detail.
- Booking card with guest counter and min/max limits.
- Simulated async loading states in Home and Room detail using `useEffect` + cleanup.
- Internal navigation through Next.js `Link`.
- Optimized images with `next/image` and remote host configuration.

## Directory Structure

Main files and folders:

- `src/app/page.tsx`
- `src/app/catalog/page.tsx`
- `src/app/rooms/[id]/page.tsx`
- `src/components/`
- `src/types/`

## Key Components

- `Navbar`
- `SearchBar`
- `CategoryFilter`
- `ListingCard`
- `SortControl`
- `MapPlaceholder`
- `PhotoGallery`
- `BookingCard`

## Tech Notes

- Type definitions are centralized in `src/types/listing.ts`.
- Mock listing data is centralized in `src/types/listingData.ts`.
- Data lists are derived from state when possible instead of duplicated.
- Functional state updates are used where previous state is required (guest counter).

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Validation Commands

```bash
npm run lint
npx tsc --noEmit
npm run build
```

All commands should pass before submitting.
