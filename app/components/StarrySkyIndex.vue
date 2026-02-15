<template>
  <div class="starry-index-card">
    <div class="card-header">
      <h3><i class="fas fa-star"></i> 今夜の星空指数</h3>
    </div>

    <div v-if="loading" class="state-message">
      <i class="fas fa-spinner fa-spin"></i> データ取得中...
    </div>

    <div v-else-if="error" class="state-message error">
      データ取得に失敗しました
    </div>

    <div v-else class="card-content">
      <div class="score-container">
        <span class="score-value">{{ indexScore }}</span>
        <span class="score-max">/100</span>
      </div>

      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: indexScore + '%' }"></div>
      </div>

      <p class="comment">{{ comment }}</p>

      <div class="weather-info">
        <small>雲量: {{ cloudCover }}% ({{ currentHour }}時現在)</small>
      </div>

      <p class="source">Powered by Open-Meteo</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";

const loading = ref(true);
const error = ref(null);
const weatherData = ref(null);
const currentHour = ref(0);

const cloudCover = computed(() => {
  if (!weatherData.value) return 0;
  // Get index for current hour (assuming API returns hourly data starting from 00:00 today)
  // We need to match the current hour to the API's time array or just index
  // Open-Meteo "forecast_days=1" returns 24 hours for today
  const now = new Date();
  const index = now.getHours();
  return weatherData.value.hourly.cloud_cover[index] || 0;
});

const indexScore = computed(() => {
  return 100 - cloudCover.value;
});

const comment = computed(() => {
  const score = indexScore.value;
  if (score >= 80) return "最高の星空観賞日和です！天の川も見えるかも？";
  if (score >= 60) return "星がきれいに見えそうです。";
  if (score >= 40) return "雲の切れ間から星が見えるかもしれません。";
  if (score >= 20) return "あいにくの曇り空です。";
  return "星空観賞には厳しい条件です。";
});

onMounted(async () => {
  currentHour.value = new Date().getHours();
  try {
    const response = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=40.2926&longitude=141.6284&hourly=cloud_cover&forecast_days=1&timezone=Asia%2FTokyo",
    );
    if (!response.ok) throw new Error("API Error");
    weatherData.value = await response.json();
  } catch (err) {
    console.error(err);
    error.value = err;
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.starry-index-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 24px;
  text-align: center;
  color: #fff;
  max-width: 400px;
  margin: 0 auto;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

.card-header h3 {
  font-family: "Zen Old Mincho", serif;
  font-size: 1.4rem;
  margin-bottom: 20px;
  color: #ffd700; /* Gold */
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.score-container {
  margin-bottom: 10px;
  font-family: "Zen Old Mincho", serif;
}

.score-value {
  font-size: 3.5rem;
  font-weight: bold;
  color: #fff;
  text-shadow: 0 0 15px rgba(255, 215, 0, 0.6);
  line-height: 1;
}

.score-max {
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.6);
  margin-left: 5px;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  margin-bottom: 20px;
  overflow: hidden;
  position: relative;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #ffd700, #ff8c00);
  border-radius: 4px;
  transition: width 1.5s cubic-bezier(0.22, 1, 0.36, 1);
  box-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
}

.comment {
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 16px;
  font-weight: 500;
}

.weather-info {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 8px;
}

.source {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.4);
}

.state-message {
  padding: 30px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.1rem;
}

.state-message.error {
  color: #ff6b6b;
}
</style>
