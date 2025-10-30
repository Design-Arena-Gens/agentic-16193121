"use client";

import { useEffect, useMemo, useState } from "react";

type YouTubeVideo = {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
  duration: string;
  views: number | null;
  author: string;
  description: string;
  uploadedAt?: string;
};

const DEFAULT_QUERY = "A family party in Italy";

export default function Home() {
  const [query, setQuery] = useState(DEFAULT_QUERY);
  const [results, setResults] = useState<YouTubeVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchResults = async (searchTerm: string) => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`/api/search?q=${encodeURIComponent(searchTerm)}`);
      if (!response.ok) {
        throw new Error(`Search failed with status ${response.status}`);
      }

      const data = (await response.json()) as { videos: YouTubeVideo[] };
      setResults(data.videos);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchResults(DEFAULT_QUERY);
  }, []);

  const featuredVideo = useMemo(() => {
    const normalizedQuery = DEFAULT_QUERY.toLowerCase();
    return (
      results.find((video) =>
        video.title.toLowerCase().includes("family") && video.title.toLowerCase().includes("ital")
      ) || results.find((video) => video.title.toLowerCase().includes(normalizedQuery)) || results[0]
    );
  }, [results]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const term = (formData.get("search") as string)?.trim();
    if (!term) {
      return;
    }
    void fetchResults(term);
  };

  return (
    <main>
      <h1>Find “A Family Party in Italy”</h1>
      <p>
        We analysed YouTube to locate the video matching the query. Explore the featured result and related
        uploads that capture Italian family celebrations.
      </p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="search"
          defaultValue={DEFAULT_QUERY}
          placeholder="Search for another video"
          aria-label="Search term"
        />
        <button type="submit" disabled={loading}>
          {loading ? "Searching…" : "Search"}
        </button>
      </form>

      {error ? (
        <div className="status error">Something went wrong: {error}</div>
      ) : (
        <div className="status">{loading ? "Fetching the latest YouTube data…" : `Showing ${results.length} matches.`}</div>
      )}

      <section className="results-grid" aria-live="polite">
        {featuredVideo && (
          <article key={featuredVideo.id} className="video-card featured">
            <img className="thumbnail" src={featuredVideo.thumbnail} alt={featuredVideo.title} loading="lazy" />
            <div className="video-content">
              <h3>{featuredVideo.title}</h3>
              <div className="meta">
                {featuredVideo.author && <span>Channel: {featuredVideo.author}</span>}
                {featuredVideo.duration && <span>Duration: {featuredVideo.duration}</span>}
                {featuredVideo.views !== null && (
                  <span>
                    {featuredVideo.views.toLocaleString()} view{featuredVideo.views === 1 ? "" : "s"}
                  </span>
                )}
                {featuredVideo.uploadedAt && <span>Uploaded: {featuredVideo.uploadedAt}</span>}
              </div>
              {featuredVideo.description && <p>{featuredVideo.description}</p>}
              <a className="video-link" href={featuredVideo.url} target="_blank" rel="noreferrer">
                Watch on YouTube
              </a>
            </div>
          </article>
        )}

        {results
          .filter((video) => !featuredVideo || video.id !== featuredVideo.id)
          .map((video) => (
            <article key={video.id} className="video-card">
              <img className="thumbnail" src={video.thumbnail} alt={video.title} loading="lazy" />
              <div className="video-content">
                <h3>{video.title}</h3>
                <div className="meta">
                  {video.author && <span>{video.author}</span>}
                  {video.duration && <span>{video.duration}</span>}
                  {video.views !== null && (
                    <span>
                      {video.views.toLocaleString()} view{video.views === 1 ? "" : "s"}
                    </span>
                  )}
                  {video.uploadedAt && <span>{video.uploadedAt}</span>}
                </div>
                {video.description && <p>{video.description}</p>}
                <a className="video-link" href={video.url} target="_blank" rel="noreferrer">
                  Open YouTube
                </a>
              </div>
            </article>
          ))}
      </section>
    </main>
  );
}
