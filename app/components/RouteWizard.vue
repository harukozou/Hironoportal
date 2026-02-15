<script setup lang="ts">
import { ref, computed, onMounted, watch } from "vue";
import { useRouter, useRoute } from "vue-router";
import {
  Car,
  Bus,
  MapPin,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
} from "lucide-vue-next";
import {
  useRoutes,
  type Transport,
  type Area,
  type Route,
} from "~/composables/useRoutes";

const router = useRouter();
const route = useRoute();
const { routes } = useRoutes();

// --- State ---
const step = ref<1 | 2 | 3>(1);
const selectedTransport = ref<Transport | null>(null);
const selectedArea = ref<Area | null>(null);

// --- State Sync with URL ---
const updateUrl = () => {
  const query: any = {};
  if (selectedTransport.value) query.transport = selectedTransport.value;
  if (selectedArea.value) query.area = selectedArea.value;

  router.replace({ query });
};

// Initialize state from URL
onMounted(() => {
  if (route.query.transport) {
    selectedTransport.value = route.query.transport as Transport;
    step.value = 2;
  }

  if (route.query.area) {
    selectedArea.value = route.query.area as Area;
    step.value = 3;
  }
});

// --- Actions ---
const selectTransport = (transport: Transport) => {
  selectedTransport.value = transport;
  step.value = 2;
  updateUrl();
};

const selectArea = (area: Area) => {
  selectedArea.value = area;
  step.value = 3;
  updateUrl();
};

const reset = () => {
  step.value = 1;
  selectedTransport.value = null;
  selectedArea.value = null;
  updateUrl();
};

const goBack = () => {
  if (step.value === 2) {
    step.value = 1;
    selectedTransport.value = null;
    updateUrl();
  } else if (step.value === 3) {
    step.value = 2;
    selectedArea.value = null;
    updateUrl();
  }
};

const goToStep = (targetStep: 1 | 2 | 3) => {
  if (targetStep === 1) {
    step.value = 1;
  } else if (targetStep === 2 && selectedTransport.value) {
    step.value = 2;
  } else if (
    targetStep === 3 &&
    selectedTransport.value &&
    selectedArea.value
  ) {
    step.value = 3;
  }
  updateUrl();
};

const goToDetail = (id: string) => {
  router.push(`/routes/${id}`);
};

// --- Results Computing ---
const filteredRoutes = computed(() => {
  if (!selectedTransport.value || !selectedArea.value) return [];
  return routes.filter(
    (r: Route) =>
      r.transport === selectedTransport.value && r.area === selectedArea.value,
  );
});
</script>

<template>
  <div class="route-wizard">
    <div class="wizard-header">
      <h2 class="wizard-title">Hirono Trip Finder</h2>
      <p class="wizard-subtitle">
        今の気分に合わせて、洋野町の楽しみ方を見つけよう
      </p>
    </div>

    <!-- Progress Indicator -->
    <div class="progress-indicator">
      <button
        type="button"
        :class="['progress-step', { active: step >= 1, clickable: true }]"
        @click="goToStep(1)"
      >
        01 Transport
      </button>
      <div class="progress-line"></div>
      <button
        type="button"
        :class="[
          'progress-step',
          { active: step >= 2, clickable: !!selectedTransport },
        ]"
        :disabled="!selectedTransport"
        @click="goToStep(2)"
      >
        02 Area
      </button>
      <div class="progress-line"></div>
      <button
        type="button"
        :class="[
          'progress-step',
          {
            active: step >= 3,
            clickable: !!selectedTransport && !!selectedArea,
          },
        ]"
        :disabled="!selectedTransport || !selectedArea"
        @click="goToStep(3)"
      >
        03 Result
      </button>
    </div>

    <!-- Main Content Area with Transition -->
    <Transition name="fade" mode="out-in">
      <!-- Step 1: Transport Selection -->
      <div v-if="step === 1" key="step1" class="step-container">
        <h3 class="step-question">移動手段は？</h3>
        <div class="selection-grid">
          <button @click="selectTransport('car')" class="image-card">
            <img
              src="/images/392e793e836d9156d61f3e5f2161c8ac_t.jpeg"
              alt="車"
              class="card-bg-image"
            />
            <div class="card-overlay">
              <div class="card-content">
                <span class="card-en">Car / Rental</span>
                <span class="card-jp">車・レンタカー</span>
              </div>
            </div>
          </button>

          <button @click="selectTransport('public')" class="image-card">
            <img
              src="/images/uge_03.jpg"
              alt="公共交通機関"
              class="card-bg-image pos-right"
            />
            <div class="card-overlay">
              <div class="card-content">
                <span class="card-en">Train / Bus</span>
                <span class="card-jp">公共交通機関</span>
              </div>
            </div>
          </button>
        </div>
      </div>

      <!-- Step 2: Area Selection -->
      <div v-else-if="step === 2" key="step2" class="step-container">
        <h3 class="step-question">どこから来る？</h3>
        <div class="selection-grid mb-large">
          <button @click="selectArea('hachinohe')" class="image-card">
            <img
              src="/images/73408ab9d5f0af462ab65f021dd0e550fefcd664 copy.jpeg"
              alt="八戸方面"
              class="card-bg-image"
            />
            <div class="card-overlay">
              <div class="card-content">
                <span class="card-en">From North</span>
                <span class="card-jp">八戸方面から</span>
              </div>
            </div>
          </button>

          <button @click="selectArea('kuji')" class="image-card">
            <img
              src="/images/kosodebeach_a_rs.webp"
              alt="久慈方面"
              class="card-bg-image"
            />
            <div class="card-overlay">
              <div class="card-content">
                <span class="card-en">From South</span>
                <span class="card-jp">久慈方面から</span>
              </div>
            </div>
          </button>
        </div>

        <div class="action-footer">
          <button @click="goBack" class="btn-text-back">
            <ArrowLeft class="icon-small" /> 戻る
          </button>
        </div>
      </div>

      <!-- Step 3: Results -->
      <div v-else-if="step === 3" key="step3" class="step-container">
        <div class="result-header">
          <h3 class="step-question no-margin">おすすめのコースはこちら！</h3>
          <p class="result-summary">
            <span class="highlight">{{
              selectedArea === "hachinohe" ? "八戸方面" : "久慈方面"
            }}</span>
            から
            <span class="highlight">{{
              selectedTransport === "car" ? "車" : "公共交通機関"
            }}</span>
            で行くプラン
          </p>
        </div>

        <div v-if="filteredRoutes.length > 0" class="results-list">
          <div
            v-for="route in filteredRoutes"
            :key="route.id"
            class="result-card"
          >
            <div class="result-image-wrapper">
              <img
                :src="route.imageUrl"
                :alt="route.title"
                class="result-image"
              />
              <div class="duration-badge">
                <i class="far fa-clock"></i> {{ route.duration }}
              </div>
            </div>
            <div class="result-content">
              <div>
                <div class="tags">
                  <span v-for="tag in route.tags" :key="tag" class="tag"
                    >#{{ tag }}</span
                  >
                </div>
                <h4 class="result-title">{{ route.title }}</h4>
                <p class="result-description">{{ route.description }}</p>
              </div>
              <div class="card-footer">
                <button class="btn-detail" @click="goToDetail(route.id)">
                  詳細を見る <ArrowRight class="small-arrow" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="no-results">
          <p class="no-results-title">
            条件に一致するルートが見つかりませんでした。
          </p>
          <p class="no-results-desc">条件を変更して再度お試しください。</p>
        </div>

        <div class="action-footer mt-large">
          <button @click="goBack" class="btn-back">戻る</button>
          <button @click="reset" class="btn-reset">
            <RotateCcw class="reset-icon" />
            条件をリセットして最初から
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.route-wizard {
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 20px;
  font-family: "Noto Sans JP", sans-serif;
  box-sizing: border-box;
}

.route-wizard * {
  box-sizing: border-box;
}

.wizard-header {
  text-align: center;
  margin-bottom: 3rem;
}

.wizard-title {
  font-size: 2.5rem;
  font-weight: 700;
  font-family: "Zen Old Mincho", serif;
  margin-bottom: 1rem;
  color: #fff;
  letter-spacing: 0.05em;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.wizard-subtitle {
  color: #ccc;
  font-size: 1rem;
  letter-spacing: 0.1em;
}

/* Progress Indicator */
.progress-indicator {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-bottom: 3rem;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.4);
  font-family: "Zen Old Mincho", serif;
  letter-spacing: 0.1em;
}

.progress-step {
  background: none;
  border: none;
  padding: 0;
  cursor: default;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.4);
  font-family: inherit;
  transition: all 0.3s ease;
}

.progress-step.clickable {
  cursor: pointer;
}

.progress-step.clickable:hover {
  color: rgba(255, 255, 255, 0.8);
}

.progress-step.active {
  color: #fff;
  font-weight: 700;
  border-bottom: 1px solid #fff;
  padding-bottom: 2px;
}

.progress-line {
  width: 40px;
  height: 1px;
  background-color: rgba(255, 255, 255, 0.2);
}

/* Steps */
.step-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.step-question {
  font-size: 2rem;
  font-weight: 500;
  margin-bottom: 2.5rem;
  color: #fff;
  font-family: "Zen Old Mincho", serif;
  letter-spacing: 0.1em;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
}

.step-question.no-margin {
  margin-bottom: 0.5rem;
}

.selection-grid {
  display: flex;
  justify-content: center;
  gap: 2rem;
  width: 100%;
  max-width: 900px;
  flex-wrap: wrap;
}

.image-card {
  position: relative;
  width: 100%;
  max-width: 380px;
  height: 500px;
  border-radius: 20px;
  overflow: hidden;
  border: none;
  cursor: pointer;
  padding: 0;
  background: #000;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  transition: transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.image-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
}

.card-bg-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition:
    transform 0.6s ease,
    filter 0.4s;
  opacity: 0.8;
}

.pos-right {
  object-position: right center;
}

.image-card:hover .card-bg-image {
  transform: scale(1.05);
  opacity: 1;
}

.card-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 50%;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.9), transparent);
  display: flex;
  align-items: flex-end;
  padding: 2rem;
  text-align: left;
}

.card-content {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.card-en {
  font-family: "Zen Old Mincho", serif;
  font-size: 1.8rem;
  color: #fff;
  font-weight: 700;
  line-height: 1.2;
}

.card-jp {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.8);
  letter-spacing: 0.1em;
}

.mb-large {
  margin-bottom: 2.5rem;
}

.action-footer {
  margin-top: 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn-text-back {
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.6);
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  transition: color 0.3s;
}

.btn-text-back:hover {
  color: #fff;
}

/* Results */
.result-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 3rem;
  text-align: center;
}

.result-icon {
  width: 48px;
  height: 48px;
  color: #2dd4bf;
  margin-bottom: 1rem;
}

.result-summary {
  color: #ccc;
  font-size: 1rem;
  margin-top: 0.5rem;
}

.highlight {
  font-weight: 700;
  color: #fff;
  border-bottom: 1px solid rgba(255, 255, 255, 0.3);
  padding-bottom: 2px;
  margin: 0 0.2rem;
}

.results-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  width: 100%;
  max-width: 900px;
}

.result-card {
  display: flex;
  flex-direction: column;
  background-color: rgba(30, 30, 40, 0.8);
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  transition: all 0.3s;
}

@media (min-width: 768px) {
  .result-card {
    flex-direction: row;
    height: 240px;
  }
}

.result-card:hover {
  border-color: rgba(255, 255, 255, 0.3);
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
}

.result-image-wrapper {
  position: relative;
  height: 200px;
}

@media (min-width: 768px) {
  .result-image-wrapper {
    width: 35%;
    height: 100%;
  }
}

.result-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.duration-badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background-color: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(4px);
  color: white;
  font-size: 0.8rem;
  padding: 0.4rem 0.8rem;
  border-radius: 30px;
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.result-content {
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex: 1;
}

@media (min-width: 768px) {
  .result-content {
    width: 65%;
  }
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.tag {
  font-size: 0.75rem;
  padding: 0.25rem 0.75rem;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 9999px;
  color: rgba(255, 255, 255, 0.8);
}

.result-title {
  font-size: 1.5rem;
  font-weight: 700;
  font-family: "Zen Old Mincho", serif;
  margin-bottom: 0.75rem;
  line-height: 1.3;
  color: #fff;
}

.result-description {
  font-size: 0.9rem;
  color: #ccc;
  line-height: 1.6;
  margin-bottom: 1rem;
  display: -webkit-box;
  line-clamp: 2;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-footer {
  display: flex;
  justify-content: flex-end;
}

.btn-detail {
  background-color: transparent;
  color: #fff;
  padding: 0.5rem 0;
  border: none;
  border-bottom: 1px solid #fff;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-detail:hover {
  color: #60a5fa;
  border-color: #60a5fa;
  gap: 1rem;
}

.small-arrow {
  width: 16px;
  height: 16px;
}

.mt-large {
  margin-top: 3rem;
}

.no-results {
  text-align: center;
  padding: 3rem;
  background-color: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
}

.btn-back,
.btn-reset {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #fff;
  padding: 0.8rem 1.5rem;
  border-radius: 30px;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-back:hover,
.btn-reset:hover {
  background: rgba(255, 255, 255, 0.2);
}

.reset-icon {
  width: 16px;
  height: 16px;
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition:
    opacity 0.4s ease,
    transform 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

@media (max-width: 768px) {
  .selection-grid {
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
  }

  .image-card {
    height: 200px;
    max-width: 100%;
  }

  .card-overlay {
    background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
    padding: 1.5rem;
  }

  .card-en {
    font-size: 1.4rem;
  }

  .wizard-title {
    font-size: 1.8rem;
  }
}
</style>
