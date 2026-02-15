<template>
  <div class="contest-page">
    <div class="page-container">
      <div class="page-header">
        <NuxtLink to="/" class="back-link">
          <i class="fas fa-arrow-left"></i> トップに戻る
        </NuxtLink>
        <h1 class="page-title">みんなのフォトコンテスト投稿</h1>
        <p class="page-subtitle">#ひろのフォトコンテスト</p>
      </div>

      <div v-if="pending" class="loading-state">
        <div class="spinner"></div>
      </div>

      <div v-else-if="posts?.length > 0" class="posts-grid">
        <ContestPostCard v-for="post in posts" :key="post.id" :post="post" />
      </div>

      <div v-else class="empty-state">
        <p>投稿がまだありません。</p>
      </div>

      <div class="page-footer">
        <p class="footer-cta">
          あなたの洋野町の写真・動画を<br /><strong
            >#ひろのフォトコンテスト</strong
          >
          で投稿しよう！
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
const { data: posts, pending } = useLazyFetch("/api/contest-posts");

useHead({
  title: "みんなのフォトコンテスト投稿 | Hirono Portal",
  meta: [
    {
      name: "description",
      content:
        "「地元の絶景・美味しいフォトコンテスト」に寄せられた投稿一覧です。",
    },
  ],
});
</script>

<style scoped>
.contest-page {
  min-height: 100vh;
  background-color: #0f172a;
  color: #fff;
  padding: 120px 20px 40px; /* Increased top padding */
  font-family: "Noto Sans JP", sans-serif;
}

.page-container {
  max-width: 1000px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 40px;
  text-align: center;
  position: relative;
}

.back-link {
  position: absolute;
  top: 0;
  left: 0;
  color: rgba(255, 255, 255, 0.6);
  text-decoration: none;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: color 0.3s;
}

.back-link:hover {
  color: #fff;
}

.page-title {
  font-size: 2rem;
  font-weight: 700;
  /* Removed Zen Old Mincho to match index page */
  margin-bottom: 10px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
}

.page-subtitle {
  color: #2d9cdb;
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 24px;
}

.loading-state,
.empty-state {
  display: flex;
  justify-content: center;
  padding: 60px 0;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: #fff;
  animation: spin 1s ease-in-out infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.page-footer {
  margin-top: 60px;
  text-align: center;
  padding: 40px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
}

.footer-cta {
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.8);
}

.footer-cta strong {
  color: #2d9cdb;
}

@media (max-width: 768px) {
  .page-title {
    font-size: 1.5rem;
    margin-top: 40px;
  }

  .back-link {
    top: -20px;
  }

  .posts-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
}
</style>
