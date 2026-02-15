import { createClient } from '@supabase/supabase-js'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()

  const accessToken = config.instagramAccessToken
  const supabaseUrl = config.supabaseUrl
  const supabaseKey = config.supabaseServiceKey || config.public?.supabaseKey

  if (!accessToken) {
    throw createError({ statusCode: 500, message: 'INSTAGRAM_ACCESS_TOKEN is not configured' })
  }

  const supabase = createClient(supabaseUrl, supabaseKey)

  // Fetch user's own Instagram posts
  const fields = 'id,caption,media_type,media_url,permalink,timestamp,username,thumbnail_url'
  const igUrl = `https://graph.instagram.com/me/media?fields=${fields}&limit=50&access_token=${accessToken}`

  let allPosts: any[] = []

  try {
    const response: any = await $fetch(igUrl)
    allPosts = response.data || []
  } catch (err: any) {
    console.error('Instagram API error:', err?.data || err?.message)
    throw createError({ statusCode: 502, message: 'Instagram API request failed' })
  }

  // Filter posts that contain #ひろのフォトコンテスト in caption
  const hashtag = '#ひろのフォトコンテスト'
  const filteredPosts = allPosts.filter((post: any) =>
    post.caption && post.caption.includes(hashtag)
  )

  // Upsert into Supabase
  let insertedCount = 0

  for (const post of filteredPosts) {
    // For VIDEO type, use thumbnail_url; for IMAGE/CAROUSEL, use media_url
    const thumbnailUrl = post.media_type === 'VIDEO'
      ? (post.thumbnail_url || post.media_url)
      : post.media_url

    const record = {
      platform: 'instagram',
      post_id: post.id,
      title: post.caption
        ? post.caption.substring(0, 100) + (post.caption.length > 100 ? '...' : '')
        : '',
      thumbnail_url: thumbnailUrl || '',
      embed_url: post.permalink || '',
      author_name: post.username || '',
      published_at: post.timestamp || new Date().toISOString()
    }

    const { error } = await supabase
      .from('contest_posts')
      .upsert(record, { onConflict: 'post_id' })

    if (!error) insertedCount++
  }

  return {
    success: true,
    totalFetched: allPosts.length,
    matchedHashtag: filteredPosts.length,
    inserted: insertedCount,
    timestamp: new Date().toISOString()
  }
})
