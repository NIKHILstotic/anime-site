// src/app/api/anime/[id]/route.js

export async function GET(req, { params }) {
  const { id } = params; // dynamic anime ID from URL

  try {
    // Fetch anime details from Jikan API
    const res = await fetch(`https://api.jikan.moe/v4/anime/${id}`);
    
    if (!res.ok) {
      return new Response(
        JSON.stringify({ error: "Anime not found" }),
        { status: 404 }
      );
    }

    const data = await res.json();

    // Return the anime data
    return new Response(JSON.stringify(data.data), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error(err);
    return new Response(
      JSON.stringify({ error: "Failed to fetch anime" }),
      { status: 500 }
    );
  }
}
