declare module "yt-search" {
  export interface VideoSearchResult {
    type: "video";
    videoId: string;
    title: string;
    url: string;
    image: string;
    thumbnail: string;
    timestamp: string;
    duration: string;
    views: number;
    author: {
      name: string;
      url: string;
    };
    description: string;
    ago: string;
  }

  export interface SearchResult {
    videos: VideoSearchResult[];
  }

  export default function ytSearch(query: string): Promise<SearchResult>;
}
