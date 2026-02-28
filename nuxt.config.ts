// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  telemetry: false,
  devtools: { enabled: true },
  app: {
    head: {
      title: "洋野町紹介サイト",
      meta: [
        {
          name: "description",
          content:
            "岩手県洋野町の魅力を紹介するサイトです。洋い海と星降る野の町、洋野町。",
        },
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
      ],
      link: [
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossorigin: "",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&family=Zen+Old+Mincho:wght@400;700&display=swap",
        },
        {
          rel: "stylesheet",
          href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css",
        },
        { rel: "stylesheet", href: "/css/styles.css" },
      ],
    },
  },
  modules: ["@nuxtjs/supabase"],
  compatibilityDate: "2026-02-13",
  supabase: {
    redirect: false,
  },
  nitro: {
    experimental: {
      tasks: true,
    },
    scheduledTasks: {
      "0 * * * *": ["cron:fetch-posts"],
    },
  },
  runtimeConfig: {
    youtubeApiKey: process.env.YOUTUBE_API_KEY || "",
    supabaseUrl: process.env.SUPABASE_URL || "",
    supabaseServiceKey: process.env.SUPABASE_KEY || "",
    instagramAccessToken: process.env.INSTAGRAM_ACCESS_TOKEN || "",
  },
});

// Trigger restart: 2026-02-14 12:12:00
