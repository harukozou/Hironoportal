import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

// Load environment variables from .env file
async function loadEnv() {
  try {
    const envPath = path.resolve(process.cwd(), ".env");
    const envFile = await fs.readFile(envPath, "utf-8");
    const envConfig = {};
    envFile.split("\n").forEach((line) => {
      const match = line.match(/^([^=]+)=(.*)$/);
      if (match) {
        let value = match[2].trim();
        if (value.startsWith('"') && value.endsWith('"')) {
          value = value.slice(1, -1);
        }
        envConfig[match[1].trim()] = value;
      }
    });
    return envConfig;
  } catch (error) {
    console.warn("Warning: .env file not found or could not be read.");
    return {};
  }
}

async function main() {
  const env = await loadEnv();
  const API_KEY = env.YOUTUBE_API_KEY || process.env.YOUTUBE_API_KEY;

  if (!API_KEY) {
    console.error(
      "Error: YOUTUBE_API_KEY is not set in .env or environment variables.",
    );
    process.exit(1);
  }

  console.log("Fetching YouTube Shorts for #ひろのフォトコンテスト...");

  const searchQuery = "ひろのフォトコンテスト|#ひろのフォトコンテスト";
  const maxResults = 50;
  const youtubeUrl = new URL("https://www.googleapis.com/youtube/v3/search");
  youtubeUrl.searchParams.set("part", "snippet");
  youtubeUrl.searchParams.set("q", searchQuery);
  youtubeUrl.searchParams.set("type", "video");
  youtubeUrl.searchParams.set("videoDuration", "short");
  youtubeUrl.searchParams.set("maxResults", String(maxResults));
  youtubeUrl.searchParams.set("order", "date");
  youtubeUrl.searchParams.set("key", API_KEY);

  let videos = [];
  try {
    const response = await fetch(youtubeUrl.toString());
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || response.statusText);
    }
    const data = await response.json();
    videos = data.items || [];
    console.log(`Fetched ${videos.length} videos from YouTube.`);
  } catch (error) {
    console.error("Error fetching from YouTube API:", error.message);
    process.exit(1);
  }

  // Load existing data
  const dataPath = path.resolve(
    process.cwd(),
    "server/data/contest-posts.json",
  );
  let existingPosts = [];
  try {
    const fileContent = await fs.readFile(dataPath, "utf-8");
    existingPosts = JSON.parse(fileContent);
  } catch (error) {
    console.log("No existing data found, creating new file.");
  }

  // Convert new videos to ContestPost format
  const newPosts = videos
    .map((video) => {
      const videoId = video.id?.videoId;
      if (!videoId) return null;

      return {
        id: `yt-${videoId}`, // Generate a stable ID
        platform: "youtube",
        post_id: videoId,
        title: video.snippet?.title || "",
        thumbnail_url:
          video.snippet?.thumbnails?.high?.url ||
          video.snippet?.thumbnails?.default?.url ||
          "",
        embed_url: `https://www.youtube.com/shorts/${videoId}`,
        author_name: video.snippet?.channelTitle || "",
        published_at: video.snippet?.publishedAt || new Date().toISOString(),
      };
    })
    .filter((post) => post !== null);

  // Merge: Add new posts at the top, avoid duplicates by post_id
  const postMap = new Map();

  // First add new posts (they will be at the front)
  for (const post of newPosts) {
    postMap.set(post.post_id, post);
  }

  // Then add existing posts if not already present (preserve older posts that might not be in the recent search results)
  for (const post of existingPosts) {
    if (!postMap.has(post.post_id)) {
      postMap.set(post.post_id, post);
    } else {
      // Optional: Update existing post with new data?
      // For now, let's assume the search result is fresher.
    }
  }

  // Convert back to array and sort by published_at descending
  const allPosts = Array.from(postMap.values()).sort((a, b) => {
    return (
      new Date(b.published_at).getTime() - new Date(a.published_at).getTime()
    );
  });

  // Write back to file
  await fs.writeFile(dataPath, JSON.stringify(allPosts, null, 2), "utf-8");
  console.log(
    `Successfully updated ${dataPath} with ${allPosts.length} posts.`,
  );
}

main();
