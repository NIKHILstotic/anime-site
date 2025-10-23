"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar"; // fixed path
import Link from "next/link";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";

  const [animeList, setAnimeList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!query) return;
    const fetchAnime = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/anime/search?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        setAnimeList(Array.isArray(data) ? data : []);
      } catch {
        setAnimeList([]);
      } finally {
        setLoading(false);
      }
    };
    fetchAnime();
  }, [query]);

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navbar />
      <div className="max-w-7xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-6">
          {query ? `Search results for "${query}"` : "Search Anime"}
        </h2>

        {loading ? (
          <p className="text-center text-gray-400 py-20 animate-pulse">
            Loading anime...
          </p>
        ) : animeList.length === 0 ? (
          <p className="text-center text-gray-400 py-20">No anime found.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {animeList.map((anime) => (
              <Link href={`/anime/${anime.mal_id}`} key={anime.mal_id}>
                <div className="cursor-pointer bg-white/10 backdrop-blur-md rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                  <div className="h-36 w-full overflow-hidden relative">
                    <img
                      src={anime.images?.jpg?.image_url || anime.image_url}
                      alt={anime.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <span className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-0.5 rounded-md">
                      ⭐ {anime.score || "?"}
                    </span>
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold text-md line-clamp-1">{anime.title}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
