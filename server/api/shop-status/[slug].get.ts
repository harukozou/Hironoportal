import { createClient } from "@supabase/supabase-js";

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, "slug");
  const config = useRuntimeConfig();
  const supabaseUrl = config.supabaseUrl;
  const supabaseKey = config.supabaseServiceKey || config.public?.supabaseKey;

  const supabase = createClient(supabaseUrl, supabaseKey);

  // Map slug to shop name
  const shopNames: Record<string, string> = {
    kamefuku: "かめふく",
    "nakano-shokudo": "なかの食堂",
    kiriya: "喜利屋",
    "hamanasu-tei": "はまなす亭",
  };

  const shopName = shopNames[slug || ""];
  if (!shopName) {
    throw createError({ statusCode: 404, message: "Shop not found" });
  }

  const { data, error } = await supabase
    .from("shops")
    .select("id, name, is_open, description, regular_schedule")
    .eq("name", shopName)
    .single();

  if (error || !data) {
    // Return a default if shop not found in DB
    return { name: shopName, is_open: false, description: "" };
  }

  return data;
});
