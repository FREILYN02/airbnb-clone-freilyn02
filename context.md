# Project Context: Airbnb UI Clone

## 1. Page Descriptions
* **Home (`/`):** The landing page featuring a top navigation bar (with a real-time interactive search input), a horizontal categories filter bar, and a responsive grid displaying property listing cards.
* **Catalog (`/catalog`):** The search results view showing the total count of available accommodations, a sorting control to arrange listings by price (Ascending/Descending), a reusable grid of listing cards, and a dedicated placeholder area for a map display.
* **Room Detail (`/rooms/[id]`):** A detailed view for a specific property. It features an interactive photo gallery with previous/next navigation buttons, a header with ratings and location details, host information, an amenities grid, and a booking card with a guest counter.

## 2. Main Components Identified
* `Navbar`: The top header containing the brand logo and the user menu dropdown/icons.
* `SearchBar`: An interactive text input used to filter property listings in real time.
* `CategoryFilter`: A horizontal scrolling row with icons and labels to switch between accommodation types.
* `ListingCard`: A reusable card component (shared across Home and Catalog views) displaying a photo placeholder, title, price per night, and star rating.
* `SortControl`: A dropdown or selector on the catalog page to sort results by price.
* `MapPlaceholder`: A styled gray box simulating the map layout on desktop and mobile.
* `PhotoGallery`: An interactive image carousel at the top of the room detail page.
* `BookingCard`: A reservation widget featuring guest increment/decrement controls (with min/max validation) and a Call-To-Action button.

## 3. Target User and Objectives
The target user is a frequent or leisure traveler looking to find and book vacation rentals efficiently from a mobile device. The primary objective is to enable them to browse properties by categories, filter accommodations via instant search keywords, compare pricing through sorting controls, and thoroughly evaluate a room's details (including photos, amenities, and capacity) to make a confident booking decision.