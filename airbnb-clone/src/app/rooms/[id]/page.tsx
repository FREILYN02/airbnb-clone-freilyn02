"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import type { Listing } from "@/types/listing";
import { mockListings } from "@/types/listingData";
import Navbar from "../../../components/Navbar";
import PhotoGallery from "../../../components/PhotoGallery";
import BookingCard from "../../../components/BookingCard";
import AmenitiesList from "../../../components/AmenitiesList";

export default function RoomDetailPage() {
  const { id } = useParams();
  const roomId = Array.isArray(id) ? id[0] : id;
  const [room, setRoom] = useState<Listing | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!roomId) {
      setRoom(null);
      setIsLoading(false);
      return;
    }

    const timer = setTimeout(() => {
      const foundRoom = mockListings.find((item) => item.id === roomId);
      setRoom(foundRoom || null);
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [roomId]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-white text-gray-900">
        <p className="text-gray-500 animate-pulse text-lg">Cargando detalles de la habitacion...</p>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-white text-gray-900 p-4">
        <h2 className="text-xl font-bold mb-4">Room not found</h2>
        <Link href="/" className="text-rose-500 underline">Back to home</Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <section className="p-4 md:p-8 max-w-4xl mx-auto">
        <Link href="/catalog" className="text-sm text-gray-600 hover:text-rose-500 mb-6 inline-block">
          Volver al catalogo
        </Link>

        <h1 className="text-3xl font-bold mb-2">{room.title}</h1>
        <p className="text-sm text-gray-600 mb-1">★ {room.rating} · {room.location}</p>
        <p className="text-sm text-gray-500 mb-6">Hosted by {room.hostName}</p>

        <PhotoGallery images={room.images} title={room.title} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <div>
              <h2 className="text-xl font-bold mb-3">About this place</h2>
              <p className="text-gray-600 leading-relaxed">{room.description}</p>
            </div>

            <AmenitiesList amenities={room.amenities} />
          </div>

          <BookingCard price={room.price} maxGuests={room.maxGuests} />
        </div>
      </section>
    </main>
  );
}