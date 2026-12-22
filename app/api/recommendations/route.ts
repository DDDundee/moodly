import { NextRequest, NextResponse } from "next/server";

type Item = { title: string; description: string; url: string; image?: string; source: string; type: string };

function searchPhrase(mood: string, want: string, category: string) {
  const moodTerms: Record<string, string> = {
    Happy: "joyful playful uplifting", Excited: "adventure energetic exciting", Calm: "peaceful serene nature",
    Inspired: "creative art ideas inspiration", Curious: "fascinating surprising discoveries", Nostalgic: "nostalgia vintage memories history",
    Sad: "comfort gentle stories human connection", Anxious: "calm grounding gentle nature", Frustrated: "movement creative outlet fresh start",
    Motivated: "creative challenge learning achievement", Lonely: "human stories friendship community", Anything: "interesting beautiful unexpected"
  };
  return `${moodTerms[mood] ?? "interesting"} ${want.toLowerCase()} ${category.toLowerCase()}`.trim();
}

async function commonsSearch(query: string): Promise<Item[]> {
  const params = new URLSearchParams({
    action: "query", generator: "search", gsrsearch: query,
    gsrnamespace: "6", gsrlimit: "6", prop: "imageinfo", iiprop: "url|extmetadata",
    iiurlwidth: "640", format: "json", origin: "*"
  });
  // Wikimedia Commons API is a public source; results link back to the original file page.
  const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, { next: { revalidate: 3600 }, headers: { "User-Agent": "MoodlyDiscovery/1.0 (prototype)" } });
  if (!response.ok) throw new Error("Wikimedia search failed");
  const data = await response.json();
  const pages = Object.values(data?.query?.pages ?? {}) as any[];
  return pages.flatMap((p: any) => {
    const info = p.imageinfo?.[0];
    if (!info?.thumburl) return [];
    const meta = info.extmetadata ?? {};
    const clean = (v: any) => String(v?.value ?? "").replace(/<[^>]*>/g, "").slice(0, 260);
    return [{ title: p.title.replace(/^File:/, ""), description: clean(meta.ImageDescription) || "An image discovery from Wikimedia Commons.", url: `https://commons.wikimedia.org/wiki/${encodeURIComponent(p.title.replaceAll(" ", "_"))}`, image: info.thumburl, source: "Wikimedia Commons", type: "Image" }];
  });
}

async function itunesSearch(query: string): Promise<Item[]> {
  const params = new URLSearchParams({ term: query, entity: "song", limit: "6" });
  const response = await fetch(`https://itunes.apple.com/search?${params}`, { next: { revalidate: 3600 } });
  if (!response.ok) throw new Error("Music search failed");
  const data = await response.json();
  return (data.results ?? []).map((r: any) => ({
    title: `${r.trackName} — ${r.artistName}`,
    description: `${r.collectionName ?? "Single"} · Preview availability depends on the track and region.`,
    url: r.trackViewUrl ?? r.artistViewUrl,
    image: r.artworkUrl100?.replace("100x100", "600x600"),
    source: "Apple iTunes Search", type: "Music"
  })).filter((r: any) => typeof r.url === "string") as Item[];
}

async function wikipediaSearch(query: string): Promise<Item[]> {
  const params = new URLSearchParams({ action: "query", list: "search", srsearch: query, srlimit: "5", format: "json", origin: "*" });
  const response = await fetch(`https://en.wikipedia.org/w/api.php?${params}`, { next: { revalidate: 3600 } });
  if (!response.ok) throw new Error("Wikipedia search failed");
  const data = await response.json();
  return (data.query?.search ?? []).map((r: any) => ({
    title: r.title,
    description: String(r.snippet ?? "").replace(/<[^>]*>/g, "").replace(/&quot;/g, '"').replace(/&#039;/g, "'").slice(0, 240) || "A topic to explore.",
    url: `https://en.wikipedia.org/?curid=${r.pageid}`,
    source: "Wikipedia", type: "Article"
  }));
}

export async function GET(request: NextRequest) {
  const mood = request.nextUrl.searchParams.get("mood") ?? "Anything";
  const want = request.nextUrl.searchParams.get("want") ?? "Surprise me";
  const category = request.nextUrl.searchParams.get("category") ?? "Surprise me";
  const query = searchPhrase(mood, want, category);
  try {
    let items: Item[] = [];
    if (category === "Listen") {
      items = await itunesSearch(`${mood} ${want}`);
    } else if (category === "A little visual wonder") {
      items = await commonsSearch(`${mood} ${want}`);
    } else if (category === "Explore the world" || category === "Watch something" || category === "Surprise me") {
      const [images, articles] = await Promise.allSettled([commonsSearch(query), wikipediaSearch(query)]);
      items = [...(images.status === "fulfilled" ? images.value.slice(0, 3) : []), ...(articles.status === "fulfilled" ? articles.value.slice(0, 3) : [])];
    } else {
      items = await wikipediaSearch(query);
    }
    return NextResponse.json({ items, query, sources: ["Wikimedia Commons", "Wikipedia", "Apple iTunes Search"] });
  } catch {
    return NextResponse.json({ items: [], message: "External sources could not be reached right now." }, { status: 200 });
  }
}
