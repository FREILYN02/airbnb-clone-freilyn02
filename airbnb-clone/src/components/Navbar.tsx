import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight text-rose-500">
          staybnb
        </Link>

        <nav className="flex items-center gap-3 text-sm">
          <Link href="/catalog" className="text-gray-700 hover:text-gray-900 transition">
            Catalog
          </Link>
          <button
            type="button"
            className="rounded-full border border-gray-300 px-4 py-2 text-gray-700 hover:border-gray-400 transition"
          >
            Profile
          </button>
        </nav>
      </div>
    </header>
  );
}
