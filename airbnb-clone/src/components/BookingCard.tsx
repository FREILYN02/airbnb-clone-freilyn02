"use client";

import { useState } from "react";

type BookingCardProps = {
  price: number;
  maxGuests: number;
};

export default function BookingCard({ price, maxGuests }: BookingCardProps) {
  const [guests, setGuests] = useState(1);
  const [nights, setNights] = useState(3);
  const totalPrice = price * nights;

  return (
    <aside className="border rounded-2xl p-6 shadow-sm h-fit bg-gray-50">
      <div className="flex justify-between items-center mb-4">
        <span className="text-xl font-bold">
          ${price} <span className="text-sm font-normal text-gray-500">night</span>
        </span>
      </div>

      <div className="mb-4 rounded-xl border border-gray-200 bg-white p-3 text-sm text-gray-700">
        <div className="flex items-center justify-between">
          <p>{nights} nights x ${price} per night</p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setNights((prev) => Math.max(1, prev - 1))}
              className="w-7 h-7 rounded-full border text-gray-700"
            >
              -
            </button>
            <button
              type="button"
              onClick={() => setNights((prev) => prev + 1)}
              className="w-7 h-7 rounded-full border text-gray-700"
            >
              +
            </button>
          </div>
        </div>
        <p className="mt-1 font-semibold text-gray-900">Total: ${totalPrice}</p>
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
