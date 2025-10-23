// Fallback anime in case API fails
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
  {
    mal_id: 3,
    title: "Demon Slayer",
    image_url: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg",
    episodes: 44,
    type: "TV",
    score: 8.6,
  },
];

export async function GET() {
  try {
    const res = await fetch("https://api.jikan.moe/v4/top/anime?limit=12");
    const data = await res.json();

    if (data && Array.isArray(data.data)) {
      return new Response(JSON.stringify(data.data), { status: 200 });
    }
    return new Response(JSON.stringify(fallbackAnime), { status: 200 });
  } catch (err) {
    console.error("Failed to fetch top anime:", err);
    return new Response(JSON.stringify(fallbackAnime), { status: 200 });
  }
}

