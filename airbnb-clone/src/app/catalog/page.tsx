"use client";

import { useState } from "react";
import Link from "next/link";
import ListingCard from "../../components/ListingCard";
import Navbar from "../../components/Navbar";
import SortControl from "../../components/SortControl";
import MapPlaceholder from "../../components/MapPlaceholder";
import type { Listing } from "@/types/listing";
import { mockListings } from "@/types/listingData";

export default function CatalogPage() {
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const sortedListings: Listing[] = [...mockListings].sort((a, b) => {
    return sortOrder === "asc" ? a.price - b.price : b.price - a.price;
  });

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />

      <section className="max-w-7xl mx-auto p-4 md:p-8">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold">Catalog</h1>
            <p className="text-gray-500 text-sm">
              {sortedListings.length} stays available
            </p>
          </div>

          <SortControl sortOrder={sortOrder} onChange={setSortOrder} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8">
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {sortedListings.map((item: Listing) => (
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