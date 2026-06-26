"use client";

import { useState } from "react";

type BookingCardProps = {
  price: number;
  maxGuests: number;
};

export default function BookingCard({ price, maxGuests }: BookingCardProps) {
  const [guests, setGuests] = useState(1);

  return (
    <aside className="border rounded-2xl p-6 shadow-sm h-fit bg-gray-50">
      <div className="flex justify-between items-center mb-4">
        <span className="text-xl font-bold">
          ${price} <span className="text-sm font-normal text-gray-500">night</span>
        </span>
      </div>

      <div className="border rounded-xl p-3 bg-white mb-4">
        <span className="text-xs font-bold text-gray-500 block uppercase">Guests</span>
        <div className="flex justify-between items-center mt-2">
          <span className="text-sm font-medium text-gray-800">
            {guests} {guests === 1 ? "guest" : "guests"}
          </span>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setGuests((prev) => Math.max(1, prev - 1))}
              className="w-8 h-8 rounded-full border flex items-center justify-center text-gray-600 hover:border-gray-900 font-bold transition select-none"
            >
              -
            </button>
            <button
              type="button"
              onClick={() => setGuests((prev) => Math.min(maxGuests, prev + 1))}
              className="w-8 h-8 rounded-full border flex items-center justify-center text-gray-600 hover:border-gray-900 font-bold transition select-none"
            >
              +
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="w-full bg-rose-500 hover:bg-rose-600 text-white font-medium py-3 rounded-xl transition"
      >
        Reserve now
      </button>
    </aside>
  );
}
