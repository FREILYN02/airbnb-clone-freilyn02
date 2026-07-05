import Link from "next/link";
import Image from "next/image";
import type { Listing } from "@/types/listing";

const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2NDAiIGhlaWdodD0iNDgwIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZTdlN2U3Ii8+PC9zdmc+";

interface ListingCardProps {
  item: Listing;
}

export default function ListingCard({ item }: ListingCardProps) {
  const coverImage =
    item.images[0] || "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500";

  return (
    <Link href={`/rooms/${item.id}`} className="block">
      <div className="relative z-0 border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition p-3 pb-4 cursor-pointer bg-white">
        <div className="w-full h-48 bg-gray-200 rounded-lg overflow-hidden relative">
          <Image
            src={coverImage}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            placeholder="blur"
            blurDataURL={BLUR_DATA_URL}
            className="object-cover"
          />
        </div>
        
        <div className="mt-3 text-gray-900">
          <div className="flex justify-between items-center">
            <h3 className="font-bold truncate max-w-[80%]">{item.title}</h3>
            <span className="text-sm text-gray-600">★ {item.rating}</span>
          </div>
          <p className="text-sm text-gray-500 truncate">{item.description}</p>
          <p className="relative z-10 mt-2 pl-12 sm:pl-0 text-sm leading-6">
            <span className="font-semibold">${item.price}</span> night
          </p>
        </div>
      </div>
    </Link>
  );
}