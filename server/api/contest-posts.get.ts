import { promises as fs } from "fs";
import path from "path";

export default defineEventHandler(async () => {
  try {
    const filePath = path.resolve(
      process.cwd(),
      "server/data/contest-posts.json",
    );
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading contest posts from JSON:", error);
    return [];
  }
});
