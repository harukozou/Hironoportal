import { createClient } from "@supabase/supabase-js";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();

  const youtubeApiKey = config.youtubeApiKey;
  const supabaseUrl = config.supabaseUrl;
  const supabaseKey = config.supabaseServiceKey || config.public?.supabaseKey;

  if (!youtubeApiKey) {
    throw createError({
      statusCode: 500,
      message: "YOUTUBE_API_KEY is not configured",
    });
  }

  const supabase = createClient(supabaseUrl, supabaseKey);

  // Fetch YouTube Shorts with #ひろのフォトコンテスト or ひろのフォトコンテスト
  // Using OR operator for broader matching
  const searchQuery = "ひろのフォトコンテスト|#ひろのフォトコンテスト";
  const maxResults = 50; // Increased to ensure we catch relevant videos even if they are not at the very top

  const youtubeUrl = new URL("https://www.googleapis.com/youtube/v3/search");
  youtubeUrl.searchParams.set("part", "snippet");
  youtubeUrl.searchParams.set("q", searchQuery);
  youtubeUrl.searchParams.set("type", "video");
  youtubeUrl.searchParams.set("videoDuration", "short"); // Shorts (< 4 min)
  youtubeUrl.searchParams.set("maxResults", String(maxResults));
  youtubeUrl.searchParams.set("order", "date");
  youtubeUrl.searchParams.set("key", youtubeApiKey);

  let videos = [];

  try {
    const response = await $fetch(youtubeUrl.toString());
    videos = (response as any).items || [];
  } catch (err: any) {
    console.error("YouTube API error:", err?.data || err?.message);
    throw createError({
      statusCode: 502,
      message: "YouTube API request failed",
    });
  }

  // Upsert into Supabase
  let insertedCount = 0;

  for (const video of videos) {
    const videoId = video.id?.videoId;
    if (!videoId) continue;

    const record = {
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

    const { error } = await supabase
      .from("contest_posts")
      .upsert(record, { onConflict: "post_id" });

    if (!error) insertedCount++;
  }

  return {
    success: true,
    fetched: videos.length,
    inserted: insertedCount,
    timestamp: new Date().toISOString(),
  };
});
