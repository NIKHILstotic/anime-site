import { NextResponse } from "next/server";
import * as ANIME from "your-anime-provider"; // Zoro

export async function GET(req, { params }) {
  const { slug } = params; // use slug from URL

  try {
    const zoro = new ANIME.Zoro();
    const anime = await zoro.fetchAnimeInfo(slug); // <-- use slug here

    if (!anime || !anime.episodes) {
      return NextResponse.json({ error: "No episodes found" }, { status: 404 });
    }

    const episodes = anime.episodes.map((ep, idx) => ({
      id: ep.id || idx,
      number: ep.number,
      title: ep.title,
      url: ep.url || "",
    }));

    return NextResponse.json({
      title: anime.title,
      description: anime.synopsis || anime.description,
      image: anime.images?.jpg?.image_url || anime.image,
      episodes,
    });
  } catch (err) {
    console.error("Error fetching episodes:", err);
    return NextResponse.json({ error: "Failed to fetch episodes" }, { status: 500 });
  }
}
