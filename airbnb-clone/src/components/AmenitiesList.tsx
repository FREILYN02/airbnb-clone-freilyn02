type AmenitiesListProps = {
  amenities: string[];
};

export default function AmenitiesList({ amenities }: AmenitiesListProps) {
  return (
    <div>
      <h3 className="text-lg font-bold mb-3">Amenities</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {amenities.map((amenity) => (
          <div
            key={amenity}
            className="rounded-xl border border-gray-200 p-3 text-sm text-gray-700 bg-gray-50"
          >
            {amenity}
          </div>
        ))}
      </div>
    </div>
  );
}