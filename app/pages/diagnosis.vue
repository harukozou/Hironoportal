<script setup lang="ts">
useHead({
  title: "観光ルート診断 | 洋野町観光ポータル",
  meta: [
    {
      name: "description",
      content:
        "あなたの好みや移動手段に合わせて、洋野町のおすすめ観光ルートを提案します。",
    },
  ],
});

definePageMeta({
  layout: "simple-header",
});
</script>

<template>
  <div class="diagnosis-page">
    <div class="diagnosis-container">
      <RouteWizard />
    </div>

    <div class="back-link">
      <NuxtLink to="/" class="btn-back">
        <i class="fas fa-arrow-left"></i> トップページへ戻る
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.diagnosis-page {
  min-height: 100vh;
  margin: 0;
  padding: 80px 20px 20px 20px;
  background: linear-gradient(to bottom, #0f0c29, #302b63, #24243e);
  color: #fff;
}

.diagnosis-container {
  background: linear-gradient(135deg, #1f1d2b 0%, #252336 100%);
  border-radius: 20px;
  padding: 3rem 2rem;
  width: 100%;
  max-width: 1000px;
  margin: 2rem auto;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.back-link {
  margin-top: 4rem; /* 余白を増やして RouteWizard のボタンと分離 */
  text-align: center;
  padding-bottom: 4rem;
}

.btn-back {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 10px 24px; /* 少しサイズを控えめに */
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 30px;
  color: rgba(255, 255, 255, 0.7); /* 少し色を抑える */
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.02);
  text-decoration: none;
  font-size: 0.9rem;
}

.btn-back:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  transform: translateY(-2px);
}

.btn-back i {
  font-size: 0.8em;
}
</style>
