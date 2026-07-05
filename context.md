# Development Instructions - Airbnb UI Clone

Act as an expert developer in Next.js, React, and TypeScript. When generating, modifying, or suggesting code for this project, you must strictly adhere to the following architectural and implementation rules:

## 1. File Line Limit (Strict Modularization)
* **Strict Rule:** No component file (`.tsx`) or page file may exceed **80 lines of code**.
* If a component grows beyond this limit, you must modularize it immediately by extracting sub-components or logic into separate files inside `src/components/` (as successfully done with `AmenitiesList.tsx`).

## 2. Routing and Navigation
* The use of standard HTML anchor tags (`<a>`) for internal navigation is **strictly forbidden**.
* Always use the `<Link>` component from `next/link` to ensure client-side navigation and prevent full page reloads.

## 3. State Management with `useState` and `useEffect`
* **UI State Only:** Use `useState` exclusively for local interface states (e.g., search queries, selected categories, active photo indices, guest counters, sorting options, and loading flags).
* **Derived States:** Do not duplicate state values. Compute filtered or sorted lists directly during the render phase by combining the base data from `listingData.ts` with the current UI states (do not synchronize them inside a `useEffect`).
* **Functional Setters:** When the next state value depends on the previous one (such as guest counters), always use functional state updates:
  - `setGuests((prev) => Math.min(MAX_GUESTS, prev + 1))`
  - `setGuests((prev) => Math.max(MIN_GUESTS, prev - 1))`

## 4. Current Application Routing Structure
* Main Catalog/Search View: `src/app/catalog/page.tsx`
* Room Detail View: `src/app/rooms/[id]/page.tsx`