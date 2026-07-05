"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ListingCard from "../components/ListingCard";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import type { Listing } from "@/types/listing";
import { mockListings } from "@/types/listingData";

export default function HomePage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const initialListings: Listing[] = mockListings;
    const timer = setTimeout(() => {
      setListings(initialListings);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const categories = ["All", ...new Set(mockListings.map((item) => item.category))];

  const filteredListings = listings.filter((item) => {
    const normalizedTerm = searchTerm.toLowerCase();
    const matchesSearch =
      item.title.toLowerCase().includes(normalizedTerm) ||
      item.description.toLowerCase().includes(normalizedTerm) ||
      item.hostName.toLowerCase().includes(normalizedTerm);
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />

      <section className="max-w-7xl mx-auto p-4 pb-24 md:p-8 md:pb-10">
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-4">Explore stays</h1>
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
        </div>

        <div className="mb-6">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelect={setSelectedCategory}
          />
        </div>

        <Link href="/catalog" className="inline-block mb-6 bg-rose-500 hover:bg-rose-600 text-white font-medium px-4 py-2 rounded-lg transition text-sm">
          Open full catalog
        </Link>

        {isLoading ? (
          <div className="flex justify-center items-center h-60">
            <p className="text-gray-500 animate-pulse">Cargando propiedades...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredListings.map((item) => (
              <ListingCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}