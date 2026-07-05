"use client";

import { useState } from "react";
import Image from "next/image";

const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjgwIiBoZWlnaHQ9IjcyMCI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2U1ZTdlYiIvPjwvc3ZnPg==";

type PhotoGalleryProps = {
  images: string[];
  title: string;
};

export default function PhotoGallery({ images, title }: PhotoGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const hasImages = images.length > 0;

  if (!hasImages) {
    return (
      <div className="w-full h-64 md:h-96 bg-gray-100 rounded-2xl mb-6 flex items-center justify-center text-gray-500">
        No photos available
      </div>
    );
  }

  const goPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full h-64 md:h-96 bg-gray-200 rounded-2xl overflow-hidden mb-6">
      <Image
        src={images[currentIndex]}
        alt={title}
        fill
        sizes="(max-width: 768px) 100vw, 896px"
        placeholder="blur"
        blurDataURL={BLUR_DATA_URL}
        className="object-cover"
      />

      <button
        type="button"
        onClick={goPrev}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-gray-800 border border-gray-200"
      >
        {"<"}
      </button>

      <button
        type="button"
        onClick={goNext}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-gray-800 border border-gray-200"
      >
        {">"}
      </button>

      <div className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
        {currentIndex + 1} / {images.length}
      </div>
    </div>
  );
}
