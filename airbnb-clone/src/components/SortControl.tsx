export type SortOption = "price-asc" | "price-desc" | "rating-desc";

type SortControlProps = {
  value: SortOption;
  onChange: (value: SortOption) => void;
};

export default function SortControl({ value, onChange }: SortControlProps) {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor="sort" className="text-sm font-medium text-gray-700">
        Sort by:
      </label>
      <select
        id="sort"
        value={value}
        onChange={(event) => onChange(event.target.value as SortOption)}
        className="border rounded-lg p-2 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 text-gray-800"
      >
        <option value="price-asc">Price: low to high</option>
        <option value="price-desc">Price: high to low</option>
        <option value="rating-desc">Rating: high to low</option>
      </select>
    </div>
  );
}
