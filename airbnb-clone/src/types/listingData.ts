import type { Listing } from "./listing";

export const mockListings: Listing[] = [
  {
    id: "1",
    title: "Oceanfront Luxury Villa",
    description: "A stunning villa with an infinity pool and panoramic Caribbean views.",
    price: 150,
    rating: 4.92,
    category: "Beach",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500"
    ],
    hostName: "Carlos",
    location: "Punta Cana, Dominican Republic",
    amenities: ["Infinity pool", "Beach access", "Fast Wi-Fi", "Breakfast included"],
    maxGuests: 8
  },
  {
    id: "2",
    title: "Modern Forest Cabin",
    description: "Escape the city in this minimalist cabin with a private hot tub.",
    price: 95,
    rating: 4.85,
    category: "Cabin",
    images: [
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=500"
    ],
    hostName: "Elena",
    location: "Asheville, North Carolina",
    amenities: ["Hot tub", "Fireplace", "Hiking trails", "Free parking"],
    maxGuests: 4
  },
  {
    id: "3",
    title: "City Loft with Skyline View",
    description: "Bright loft in the city center with floor-to-ceiling windows.",
    price: 130,
    rating: 4.78,
    category: "City",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500"
    ],
    hostName: "Maya",
    location: "Chicago, Illinois",
    amenities: ["Workspace", "Gym access", "Self check-in", "Air conditioning"],
    maxGuests: 3
  },
  {
    id: "4",
    title: "Desert Dome Retreat",
    description: "Unique geodesic dome with starry sky views and a private outdoor deck.",
    price: 110,
    rating: 4.88,
    category: "Unique",
    images: [
      "https://images.unsplash.com/photo-1470246973918-29a93221c455?w=500",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=500"
    ],
    hostName: "Noah",
    location: "Sedona, Arizona",
    amenities: ["Mountain views", "Outdoor fire pit", "Kitchenette", "Free parking"],
    maxGuests: 2
  },
  {
    id: "5",
    title: "Lake House with Private Dock",
    description: "Spacious waterfront home perfect for families and weekend kayaking trips.",
    price: 175,
    rating: 4.95,
    category: "Lake",
    images: [
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=500",
      "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=500"
    ],
    hostName: "Avery",
    location: "Lake Tahoe, California",
    amenities: ["Private dock", "Kayaks", "BBQ grill", "Washer and dryer"],
    maxGuests: 6
  },
  {
    id: "6",
    title: "Historic Townhouse Getaway",
    description: "Charming townhouse in a walkable historic district near cafes and museums.",
    price: 125,
    rating: 4.81,
    category: "City",
    images: [
      "https://images.unsplash.com/photo-1494526585095-c41746248156?w=500",
      "https://images.unsplash.com/photo-1501183638710-841dd1904471?w=500"
    ],
    hostName: "Sofia",
    location: "Charleston, South Carolina",
    amenities: ["Balcony", "Pet friendly", "Fast Wi-Fi", "Self check-in"],
    maxGuests: 5
  }
];
