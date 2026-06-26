type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <label className="block w-full">
      <span className="sr-only">Search stays</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by title, description, or host"
        className="w-full rounded-full border border-gray-300 bg-white px-5 py-3 text-sm text-gray-800 shadow-sm outline-none transition focus:ring-2 focus:ring-rose-500"
      />
    </label>
  );
}
