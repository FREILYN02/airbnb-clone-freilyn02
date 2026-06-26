type SortOrder = "asc" | "desc";

type SortControlProps = {
  sortOrder: SortOrder;
  onChange: (order: SortOrder) => void;
};

export default function SortControl({ sortOrder, onChange }: SortControlProps) {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor="sort" className="text-sm font-medium text-gray-700">
        Sort by price:
      </label>
      <select
        id="sort"
        value={sortOrder}
        onChange={(event) => onChange(event.target.value as SortOrder)}
        className="border rounded-lg p-2 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 text-gray-800"
      >
        <option value="asc">Low to high</option>
        <option value="desc">High to low</option>
      </select>
    </div>
  );
}
