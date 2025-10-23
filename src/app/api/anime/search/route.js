export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("q") || "";

  // Fallback data if API fails
  const fallbackAnime = [
    {
      mal_id: 1,
      title: "Naruto",
      image_url: "https://cdn.myanimelist.net/images/anime/13/17405.jpg",
      episodes: 220,
      type: "TV",
      score: 8.2,
    },
    {
      mal_id: 2,
      title: "Attack on Titan",
      image_url: "https://cdn.myanimelist.net/images/anime/10/47347.jpg",
      episodes: 75,
      type: "TV",
      score: 9.1,
    },
  ];

  // If no search query, return fallback or trending
  if (!query) {
    return new Response(JSON.stringify(fallbackAnime), { status: 200 });
  }

  try {
    const res = await fetch(
      `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(query)}&limit=12`
    );
    const data = await res.json();

    if (data && Array.isArray(data.data)) {
      return new Response(JSON.stringify(data.data), { status: 200 });
    }

    return new Response(JSON.stringify(fallbackAnime), { status: 200 });
  } catch (err) {
    console.error("Failed to search anime:", err);
    return new Response(JSON.stringify(fallbackAnime), { status: 200 });
  }
}
