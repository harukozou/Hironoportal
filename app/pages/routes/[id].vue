<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useRoutes } from "~/composables/useRoutes";
import { ArrowLeft, Clock, MapPin, Car, Bus } from "lucide-vue-next";

const router = useRouter();

const route = useRoute();
const routeId = computed(() => route.params.id as string);

const { getRouteById } = useRoutes();
const routeData = computed(() => getRouteById(routeId.value));

useHead({
  title: routeData.value
    ? `${routeData.value.title} | 洋野町観光ルート`
    : "ルートが見つかりません",
});

definePageMeta({
  layout: "simple-header",
});
</script>

<template>
  <div class="route-detail-page">
    <div v-if="routeData" class="container">
      <div class="back-link">
        <button
          @click="router.back()"
          class="back-btn"
          style="background: none; border: none; cursor: pointer; padding: 0"
        >
          <ArrowLeft class="icon" /> 診断に戻る
        </button>
      </div>

      <div class="hero-section">
        <img
          :src="routeData.imageUrl"
          :alt="routeData.title"
          class="hero-image"
        />
      </div>

      <div class="content-section">
        <div class="route-summary-header">
          <img :src="routeData.imageUrl" class="summary-thumbnail" alt="" />
          <div class="summary-text">
            <div class="tags">
              <span v-for="tag in routeData.tags" :key="tag" class="tag"
                >#{{ tag }}</span
              >
            </div>
            <h1 class="route-title-main">{{ routeData.title }}</h1>
          </div>
        </div>

        <div class="info-grid">
          <div class="info-item">
            <Clock class="info-icon" />
            <span class="info-label">所要時間:</span>
            <span class="info-value">{{ routeData.duration }}</span>
          </div>
          <div class="info-item">
            <MapPin class="info-icon" />
            <span class="info-label">エリア:</span>
            <span class="info-value">{{
              routeData.area === "hachinohe" ? "八戸方面" : "久慈方面"
            }}</span>
          </div>
          <div class="info-item">
            <component
              :is="routeData.transport === 'car' ? Car : Bus"
              class="info-icon"
            />
            <span class="info-label">移動手段:</span>
            <span class="info-value">{{
              routeData.transport === "car" ? "車" : "公共交通機関"
            }}</span>
          </div>
        </div>

        <div class="description-box">
          <h2 class="section-title">プラン概要</h2>
          <p class="description-text">{{ routeData.description }}</p>

          <div
            v-if="routeData.timeline && routeData.timeline.length > 0"
            class="timeline-section"
          >
            <h3 class="subsection-title">
              タイムライン <span class="timeline-note">※時間は目安です</span>
            </h3>
            <div class="timeline-container">
              <div
                v-for="(point, index) in routeData.timeline"
                :key="index"
                class="timeline-item"
              >
                <div class="timeline-left">
                  <div class="timeline-time">{{ point.time }}</div>
                </div>
                <div class="timeline-center">
                  <div class="timeline-dot"></div>
                  <div
                    class="timeline-line"
                    v-if="index < routeData.timeline.length - 1"
                  ></div>
                </div>
                <div class="timeline-content">
                  <h4 class="timeline-point-title">{{ point.title }}</h4>
                  <p class="timeline-point-desc">{{ point.description }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="details-content" v-if="routeData.details">
            <h3 class="subsection-title">詳細ガイド</h3>
            <p>{{ routeData.details }}</p>
          </div>
        </div>

        <div class="map-section" v-if="routeData.mapEmbedUrl">
          <h2 class="section-title">ルートマップ</h2>
          <div class="map-container">
            <iframe
              :src="routeData.mapEmbedUrl"
              width="100%"
              height="400"
              style="border: 0"
              allowfullscreen
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        <div class="bottom-action">
          <button
            @click="router.back()"
            class="btn-primary"
            style="border: none; cursor: pointer"
          >
            <ArrowLeft class="icon-small" /> 診断結果に戻る
          </button>
        </div>
      </div>
    </div>

    <div v-else class="not-found">
      <p>指定されたルートが見つかりませんでした。</p>
      <NuxtLink to="/diagnosis" class="btn-primary">診断トップへ戻る</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.route-detail-page {
  min-height: 100vh;
  background-color: #111827; /* gray-900 */
  color: #fff;
  padding: 2rem 1rem;
  font-family: "Noto Sans JP", sans-serif;
}

.container {
  max-width: 800px;
  margin: 0 auto;
}

.back-link {
  margin-bottom: 1.5rem;
}

.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #9ca3af; /* gray-400 */
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.3s;
}

.back-btn:hover {
  color: #fff;
}

.back-btn .icon {
  width: 18px;
  height: 18px;
}

.hero-section {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  margin-bottom: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.hero-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;
}

/* Hero overlay removed */

.tags {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.tag {
  background-color: rgba(255, 255, 255, 0.2);
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.8rem;
  backdrop-filter: blur(4px);
}

/* Original route-title in overlay removed */

.content-section {
  background-color: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  margin-top: -2rem; /* Pull up onto hero image slightly */
  position: relative;
  z-index: 10;
}

.route-summary-header {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.summary-thumbnail {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  border: 2px solid rgba(255, 255, 255, 0.1);
  flex-shrink: 0;
}

.summary-text {
  flex: 1;
}

.route-title-main {
  font-family: "Zen Old Mincho", serif;
  font-size: 1.8rem;
  font-weight: 700;
  line-height: 1.3;
  color: #fff;
  margin: 0;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.info-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.5rem;
}

.info-icon {
  width: 24px;
  height: 24px;
  color: #60a5fa; /* blue-400 */
}

.info-label {
  font-size: 0.75rem;
  color: #9ca3af;
}

.info-value {
  font-weight: 700;
  font-size: 1rem;
}

.section-title {
  font-family: "Zen Old Mincho", serif;
  font-size: 1.4rem;
  margin-bottom: 1rem;
  border-left: 4px solid #60a5fa;
  padding-left: 1rem;
}

.description-text {
  font-size: 1rem;
  line-height: 1.8;
  color: #d1d5db; /* gray-300 */
  margin-bottom: 1.5rem;
}

.subsection-title {
  font-weight: 700;
  font-size: 1.1rem;
  margin-bottom: 0.75rem;
  color: #e5e7eb; /* gray-200 */
}

.details-content {
  background-color: rgba(0, 0, 0, 0.2);
  padding: 1.5rem;
  border-radius: 8px;
  line-height: 1.7;
  color: #ccc;
}

.map-section {
  margin-top: 2rem;
}

.map-container {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
  background-color: #1f2937;
}

.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 50vh;
  gap: 1rem;
  color: #9ca3af;
}

.btn-primary {
  background-color: #2563eb;
  color: #fff;
  padding: 0.75rem 1.5rem;
  border-radius: 9999px;
  text-decoration: none;
  font-weight: 700;
  transition: background-color 0.3s;
}

.btn-primary:hover {
  background-color: #3b82f6;
}

@media (max-width: 640px) {
  .hero-image {
    height: 240px;
  }

  .route-title {
    font-size: 1.4rem;
  }

  .info-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .info-item {
    flex-direction: row;
    gap: 1rem;
  }
}

.bottom-action {
  margin-top: 3rem;
  text-align: center;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.icon-small {
  width: 18px;
  height: 18px;
  margin-right: 0.5rem;
  vertical-align: middle;
}

/* Timeline Styles */
.timeline-section {
  margin-bottom: 2rem;
}

.timeline-container {
  display: flex;
  flex-direction: column;
}

.timeline-item {
  display: flex;
  position: relative;
  padding-bottom: 1.5rem;
}

.timeline-item:last-child {
  padding-bottom: 0;
}

.timeline-left {
  width: 60px;
  text-align: right;
  padding-right: 1rem;
  flex-shrink: 0;
}

.timeline-time {
  font-family: "Zen Old Mincho", serif;
  font-weight: 700;
  color: #60a5fa;
  font-size: 0.9rem;
  padding-top: 0.2rem;
}

.timeline-center {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-right: 1rem;
  position: relative;
}

.timeline-dot {
  width: 12px;
  height: 12px;
  background-color: #60a5fa;
  border-radius: 50%;
  z-index: 1;
  margin-top: 0.4rem;
  box-shadow: 0 0 0 4px rgba(96, 165, 250, 0.2);
}

.timeline-line {
  width: 2px;
  background-color: rgba(255, 255, 255, 0.1);
  flex-grow: 1;
  position: absolute;
  top: 1rem;
  bottom: -0.4rem; /* Extend to next dot */
}

.timeline-content {
  flex-grow: 1;
  background-color: rgba(255, 255, 255, 0.03);
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.timeline-point-title {
  font-weight: 700;
  font-size: 1rem;
  margin: 0 0 0.25rem 0;
  color: #e5e7eb;
}

.timeline-point-desc {
  font-size: 0.9rem;
  color: #9ca3af;
  margin: 0;
  line-height: 1.5;
}

.timeline-note {
  font-size: 0.8rem;
  color: #9ca3af;
  font-weight: 400;
  margin-left: 0.5rem;
  font-family: "Noto Sans JP", sans-serif;
}
</style>
