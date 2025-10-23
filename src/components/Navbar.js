"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query) return;
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <nav className="w-full bg-white/10 backdrop-blur-lg border-b border-gray-700 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        <h1
          className="font-bold text-2xl text-white cursor-pointer"
          onClick={() => router.push("/")}
        >
          AnimeHub
        </h1>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Search anime..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="px-3 py-1 rounded-lg border border-gray-600 bg-white/10 text-white placeholder-gray-300 outline-none focus:ring-1 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="px-3 py-1 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors"
          >
            Search
          </button>
        </form>

        {/* Navigation Links */}
        <ul className="flex gap-6 text-white font-medium">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/trending">Trending</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
