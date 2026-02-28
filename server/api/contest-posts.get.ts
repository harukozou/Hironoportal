import contestPosts from "../data/contest-posts.json";

export default defineEventHandler(async () => {
  try {
    // In a Vercel/Nitro environment, importing the JSON directly 
    // is the safest way to ensure it gets bundled and prevents path resolution errors.
    return contestPosts;
  } catch (error) {
    console.error("Error reading contest posts:", error);
    return [];
  }
});
