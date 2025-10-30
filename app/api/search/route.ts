import { NextResponse } from "next/server";

const DEFAULT_QUERY = "A family party in Italy";

type YtSearchVideo = {
  videoId: string;
  title: string;
  url: string;
  image: string;
  timestamp: string;
  views: number;
  author: {
    name: string;
  };
  description: string;
  ago: string;
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim() || DEFAULT_QUERY;

  try {
    const { default: ytSearch } = await import("yt-search");
    const results = await ytSearch(query);

    const videos = (results.videos as YtSearchVideo[] | undefined)?.slice(0, 9).map((video) => ({
      id: video.videoId,
      title: video.title,
      url: video.url,
      thumbnail: video.image,
      duration: video.timestamp,
      views: Number.isFinite(video.views) ? video.views : null,
      author: video.author?.name ?? "",
      description: video.description,
      uploadedAt: video.ago,
    }));

    return NextResponse.json({ query, videos: videos ?? [] });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ query, videos: [], error: message }, { status: 500 });
  }
}
