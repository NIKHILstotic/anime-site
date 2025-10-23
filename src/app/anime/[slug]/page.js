"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Navbar from "../../../components/Navbar";

export default function AnimeDetail() {
  const { id } = useParams();
  const [anime, setAnime] = useState(null);
  const [selectedEp, setSelectedEp] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnime = async () => {
      try {
        const res = await fetch(`/api/episodes/${id}`);
        const data = await res.json();
        setAnime(data);
        if (data?.episodes?.length > 0) setSelectedEp(data.episodes[0]);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnime();
  }, [id]);

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navbar />
      <div className="max-w-6xl mx-auto p-6">
        {loading ? (
          <p className="text-center py-20 animate-pulse">Loading...</p>
        ) : !anime ? (
          <p className="text-center py-20">Anime not found.</p>
        ) : (
          <>
            <div className="flex flex-col md:flex-row gap-6 mb-8">
              <img
                src={anime.image}
                alt={anime.title}
                className="w-60 h-80 object-cover rounded-xl shadow-lg"
              />
              <div>
                <h1 className="text-3xl font-bold mb-2">{anime.title}</h1>
                <p className="text-gray-300 mb-4">{anime.description}</p>
                <p className="text-sm text-gray-400">
                  Episodes: {anime.episodes?.length || "?"}
                </p>
              </div>
            </div>

            {selectedEp ? (
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-2">
                  Now Playing: {selectedEp.title || `Episode ${selectedEp.number}`}
                </h2>
                <video
                  controls
                  src={selectedEp.url}
                  className="w-full rounded-xl border border-gray-700 shadow-md"
                />
              </div>
            ) : (
              <p className="text-gray-400">No episode selected.</p>
            )}

            <div>
              <h3 className="text-xl font-semibold mb-4">Episodes</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {anime.episodes?.map((ep) => (
                  <button
                    key={ep.id}
                    onClick={() => setSelectedEp(ep)}
                    className={`p-3 rounded-lg text-left transition-all ${
                      selectedEp?.id === ep.id
                        ? "bg-blue-600 text-white"
                        : "bg-white/10 hover:bg-white/20"
                    }`}
                  >
                    <p className="font-medium">Ep {ep.number}</p>
                    <p className="text-xs text-gray-300 line-clamp-1">{ep.title}</p>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
