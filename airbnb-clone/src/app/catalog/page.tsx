"use client";

import { useState } from "react";
import Link from "next/link";
import ListingCard from "../../components/ListingCard";
import Navbar from "../../components/Navbar";
import SearchBar from "../../components/SearchBar";
import CategoryFilter from "../../components/CategoryFilter";
import SortControl from "../../components/SortControl";
import type { SortOption } from "../../components/SortControl";
import MapPlaceholder from "../../components/MapPlaceholder";
import { mockListings } from "@/types/listingData";

export default function CatalogPage() {
  const [sortOption, setSortOption] = useState<SortOption>("price-asc");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", ...new Set(mockListings.map((item) => item.category))];
  const normalizedQuery = searchQuery.toLowerCase();
  const visibleListings = [...mockListings]
    .filter((item) => {
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch =
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery) ||
        item.hostName.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortOption === "price-desc") return b.price - a.price;
      if (sortOption === "rating-desc") return b.rating - a.rating;
      return a.price - b.price;
    });

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />

      <section className="max-w-7xl mx-auto p-4 pb-24 md:p-8 md:pb-10">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold">Catalog</h1>
            <p className="text-gray-500 text-sm">{visibleListings.length} stays available</p>
          </div>

          <SortControl value={sortOption} onChange={setSortOption} />
        </div>

        <div className="space-y-4 mb-6">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelect={setSelectedCategory}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8">
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {visibleListings.map((item) => (
                <ListingCard key={item.id} item={item} />
              ))}
            </div>

            <Link href="/" className="inline-block mt-6 text-sm text-rose-500 hover:text-rose-600">
              Back to home
            </Link>
          </div>

          <MapPlaceholder />
        </div>
      </section>
    </main>
  );
}