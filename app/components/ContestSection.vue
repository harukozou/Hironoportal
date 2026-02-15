<template>
  <section id="contest" class="section contest-section">
    <div class="container">
      <div class="contest-header text-center">
        <p class="sub-title">みんなで作る</p>
        <h2 class="section-title">「地元の絶景・美味しいフォトコンテスト」</h2>
        <p class="hashtag-label">#ひろのフォトコンテスト</p>
      </div>

      <!-- YouTube Shorts Grid -->
      <div v-if="posts?.length > 0">
        <div class="contest-grid">
          <ContestPostCard
            v-for="post in posts.slice(0, 4)"
            :key="post.id"
            :post="post"
          />
        </div>

        <div class="view-all-container">
          <NuxtLink to="/contest" class="view-all-link">
            すべての投稿を見る <i class="fas fa-arrow-right"></i>
          </NuxtLink>
        </div>
      </div>

      <!-- Fallback: Static Content -->
      <div v-else class="contest-fallback">
        <div class="news-grid">
          <div class="news-card card-image">
            <img src="/images/waterfall.png" alt="フォトコンテスト入賞作品" />
            <div class="card-image-overlay">
              <i class="fas fa-camera"></i> 第1回グランプリ作品
            </div>
          </div>
          <div class="news-card card-orange">
            <div class="card-bar bar-multi-horizontal">
              <span class="bg-red"></span>
              <span class="bg-green"></span>
              <span class="bg-dark"></span>
            </div>
          </div>
          <div class="news-card card-purple">
            <div class="card-bar bar-green-orange">
              <span class="bg-green"></span>
              <span class="bg-orange"></span>
            </div>
          </div>
          <div class="news-card card-green">
            <div class="card-bar bar-red-blue">
              <span class="bg-red"></span>
              <span class="bg-white"></span>
              <span class="bg-dark-blue"></span>
            </div>
          </div>
        </div>
      </div>

      <div class="text-center contest-cta">
        <p class="cta-text">
          あなたの洋野町の写真・動画を<br /><strong
            >#ひろのフォトコンテスト</strong
          >
          で投稿しよう！
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
const { data: posts, pending } = useLazyFetch("/api/contest-posts");
</script>

<style scoped>
.hashtag-label {
  display: inline-block;
  margin-top: 12px;
  padding: 6px 20px;
  background: linear-gradient(
    135deg,
    rgba(45, 156, 219, 0.2),
    rgba(39, 174, 96, 0.2)
  );
  border: 1px solid rgba(45, 156, 219, 0.3);
  border-radius: 20px;
  color: #2d9cdb;
  font-size: 0.95rem;
  font-weight: 700;
}

.contest-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
  margin-top: 32px;
}

.view-all-container {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
  padding-right: 10px;
}

.view-all-link {
  color: #fff;
  text-decoration: none;
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  gap: 8px;
  transition:
    color 0.3s,
    gap 0.3s;
  padding: 8px 16px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 30px;
  background: rgba(0, 0, 0, 0.2);
}

.view-all-link:hover {
  color: #2d9cdb;
  gap: 12px;
  background: rgba(0, 0, 0, 0.4);
  border-color: #2d9cdb;
}

.contest-cta {
  margin-top: 40px;
}

.cta-text {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.95rem;
  line-height: 1.8;
}

.cta-text strong {
  color: #2d9cdb;
}

.card-image-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 15px;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.7), transparent);
  color: white;
  font-size: 0.8rem;
}

@media (max-width: 600px) {
  .contest-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
}
</style>
