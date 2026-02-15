<template>
  <div class="admin-page">
    <header class="admin-header">
      <div class="admin-header-inner">
        <h1>店舗管理ダッシュボード</h1>
        <div class="admin-user-info">
          <span class="user-email">{{ user?.email }}</span>
          <button @click="handleLogout" class="logout-btn">ログアウト</button>
        </div>
      </div>
    </header>

    <main class="admin-main">
      <div class="admin-container">
        <!-- Loading State -->
        <div v-if="loading" class="loading-state">
          <p>読み込み中...</p>
          <div v-if="showRetry" style="margin-top: 20px">
            <p style="font-size: 0.9rem; margin-bottom: 10px; opacity: 0.7">
              読み込みに時間がかかっています
            </p>
            <button @click="forceLoad" class="retry-btn">
              強制的に表示する
            </button>
          </div>
        </div>

        <!-- No Shops -->
        <div v-else-if="shops.length === 0" class="empty-state">
          <i class="fas fa-store"></i>
          <p>管理する店舗がありません</p>
        </div>

        <!-- Shop Cards -->
        <div v-else class="shop-cards">
          <div v-for="shop in shops" :key="shop.id" class="shop-card">
            <div class="shop-info">
              <h2>{{ shop.name }}</h2>
              <p v-if="shop.description">{{ shop.description }}</p>
            </div>
            <div class="shop-status">
              <div
                :class="['status-display', shop.is_open ? 'open' : 'closed']"
              >
                <div class="status-icon">
                  <i v-if="shop.is_open" class="fas fa-door-open"></i>
                  <i v-else class="fas fa-door-closed"></i>
                </div>
                <span class="status-text">{{
                  shop.is_open ? "OPEN" : "CLOSED"
                }}</span>
              </div>

              <label class="switch">
                <input
                  type="checkbox"
                  :checked="shop.is_open"
                  @change="toggleStatus(shop)"
                  :disabled="toggling === shop.id"
                />
                <span class="slider round"></span>
              </label>
            </div>

            <!-- Schedule Settings -->
            <div class="schedule-settings">
              <h4><i class="far fa-clock"></i> 週間スケジュール設定</h4>
              <div class="schedule-controls">
                <div v-for="(day, key) in weekDays" :key="key" class="day-row">
                  <div class="day-label">
                    <label>
                      <input
                        type="checkbox"
                        v-model="shop.regular_schedule[key].isOpen"
                      />
                      {{ day }}
                    </label>
                  </div>
                  <div
                    class="time-inputs"
                    :class="{ disabled: !shop.regular_schedule[key].isOpen }"
                  >
                    <input
                      type="time"
                      v-model="shop.regular_schedule[key].open"
                      :disabled="!shop.regular_schedule[key].isOpen"
                    />
                    <span class="separator">~</span>
                    <input
                      type="time"
                      v-model="shop.regular_schedule[key].close"
                      :disabled="!shop.regular_schedule[key].isOpen"
                    />
                  </div>
                </div>

                <button
                  @click="saveSchedule(shop)"
                  class="save-btn"
                  :disabled="saving === shop.id"
                >
                  <span v-if="saving === shop.id">保存中...</span>
                  <span v-else>設定を保存</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <NuxtLink to="/" class="back-link-admin">
      <i class="fas fa-arrow-left"></i> トップページに戻る
    </NuxtLink>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from "vue";

definePageMeta({
  middleware: "auth",
  layout: "admin",
});

const supabase = useSupabaseClient();
const user = useSupabaseUser();

const shops = ref([]);
const loading = ref(true);
const isFetching = ref(false);
const toggling = ref(null);
const saving = ref(null);
const showRetry = ref(false);

const weekDays = {
  mon: "月",
  tue: "火",
  wed: "水",
  thu: "木",
  fri: "金",
  sat: "土",
  sun: "日",
};

const fetchShops = async () => {
  if (isFetching.value) return;

  if (!user.value) {
    loading.value = false;
    return;
  }

  isFetching.value = true;
  loading.value = true;

  try {
    const userId = user.value.id || user.value.sub;

    // Explicitly wrap Supabase/Postgrest builder in a real Promise
    const queryPromise = new Promise((resolve) => {
      supabase
        .from("shops")
        .select("*")
        .eq("manager_id", userId)
        .order("name")
        .then((result) => resolve(result));
    });

    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => {
        reject(new Error("Timeout"));
      }, 5000);
    });

    const result = await Promise.race([queryPromise, timeoutPromise]);
    const { data, error } = result;

    if (error) throw error;

    if (data) {
      // Initialize regular_schedule if empty or missing
      shops.value = data.map((s) => {
        if (
          !s.regular_schedule ||
          Object.keys(s.regular_schedule).length === 0
        ) {
          s.regular_schedule = {
            mon: { isOpen: true, open: "09:00", close: "18:00" },
            tue: { isOpen: true, open: "09:00", close: "18:00" },
            wed: { isOpen: true, open: "09:00", close: "18:00" },
            thu: { isOpen: true, open: "09:00", close: "18:00" },
            fri: { isOpen: true, open: "09:00", close: "18:00" },
            sat: { isOpen: true, open: "09:00", close: "18:00" },
            sun: { isOpen: true, open: "09:00", close: "18:00" },
          };
        }
        return s;
      });
    }
  } catch (e) {
    console.error("Failed to fetch shops:", e);
  } finally {
    loading.value = false;
    isFetching.value = false;
  }
};

const toggleStatus = async (shop) => {
  toggling.value = shop.id;
  const { error } = await supabase
    .from("shops")
    .update({ is_open: !shop.is_open })
    .eq("id", shop.id);

  if (!error) {
    shop.is_open = !shop.is_open;
  }
  toggling.value = null;
};

const saveSchedule = async (shop) => {
  saving.value = shop.id;
  const { error } = await supabase
    .from("shops")
    .update({
      regular_schedule: shop.regular_schedule,
    })
    .eq("id", shop.id);

  if (error) {
    console.error("Failed to save schedule:", error);
    // Optionally, revert changes or show an error message
  }
  saving.value = null;
};

const forceLoad = () => {
  loading.value = false;
  isFetching.value = false;
};

const handleLogout = async () => {
  await supabase.auth.signOut();
  navigateTo("/login");
};

onMounted(() => {
  // Watch immediate handles the first fetch, so we don't strictly need to call it here.
  // But to be safe against race conditions where watch fires before component mount (rare but possible),
  // we can call it. The isFetching guard will prevent double execution.
  fetchShops();

  // Safety timeout in case everything else fails
  setTimeout(() => {
    if (loading.value) {
      showRetry.value = true;
      // Auto-resolve if it's just stuck
      loading.value = false;
    }
  }, 5000);
});

watch(
  user,
  () => {
    fetchShops();
  },
  { immediate: true },
);
</script>

<style scoped>
.admin-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #1f1d2b 0%, #252336 100%);
  color: #fff;
  padding-top: 80px;
}

.admin-header {
  background: rgba(255, 255, 255, 0.05);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding: 16px 0;
}

.admin-header-inner {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.admin-header h1 {
  font-size: 1.3rem;
  font-family: "Noto Sans JP", sans-serif;
}

.admin-user-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-email {
  color: rgba(255, 255, 255, 0.5);
  font-size: 0.85rem;
}

.logout-btn {
  padding: 8px 16px;
  background: rgba(231, 76, 60, 0.2);
  border: 1px solid rgba(231, 76, 60, 0.4);
  border-radius: 6px;
  color: #e74c3c;
  cursor: pointer;
  font-size: 0.85rem;
  transition: background 0.3s;
}

.logout-btn:hover {
  background: rgba(231, 76, 60, 0.3);
}

.admin-main {
  padding: 40px 20px;
}

.admin-container {
  max-width: 900px;
  margin: 0 auto;
}

.loading-state,
.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: rgba(255, 255, 255, 0.5);
}

.empty-state i {
  font-size: 3rem;
  margin-bottom: 16px;
  display: block;
}

.shop-cards {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.shop-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: border-color 0.3s;
}

.shop-card:hover {
  border-color: rgba(255, 255, 255, 0.2);
}

.shop-info h2 {
  font-size: 1.2rem;
  margin-bottom: 4px;
}

.schedule-settings {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.schedule-settings h4 {
  font-size: 1rem;
  margin-bottom: 12px;
  color: rgba(255, 255, 255, 0.8);
  display: flex;
  align-items: center;
  gap: 8px;
}

.schedule-controls {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
}

.time-inputs {
  display: flex;
  align-items: center;
  gap: 12px;
  transition: opacity 0.3s;
}

.time-inputs.disabled {
  opacity: 0.5;
  pointer-events: none;
}

.time-input-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

/* Debug Styles */
.debug-section {
  max-width: 900px;
  margin: 40px auto;
  padding: 20px;
  background: rgba(0, 0, 0, 0.3);
  border: 1px dashed rgba(255, 255, 255, 0.3);
  border-radius: 8px;
}

.debug-btn {
  margin: 10px 0;
  padding: 6px 12px;
  background: #555;
  color: #fff;
  border: none;
  cursor: pointer;
}

.debug-shop-item {
  padding: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.manager-id {
  font-size: 0.8rem;
  color: #aaa;
  margin: 0 10px;
}

.claim-btn {
  padding: 4px 8px;
  background: #e67e22;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.time-input-group label {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.5);
}

.time-input-group input {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #fff;
  border-radius: 4px;
  padding: 4px 8px;
  font-family: inherit;
}

.save-btn {
  align-self: flex-start;
  padding: 8px 16px;
  background: #2d9cdb;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: background 0.3s;
}

.save-btn:hover:not(:disabled) {
  background: #238ac3;
}

.save-btn:disabled {
  opacity: 0.7;
  cursor: wait;
}

.shop-info p {
  color: rgba(255, 255, 255, 0.5);
  font-size: 0.9rem;
}

.shop-status {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
}

.status-display {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  border: 4px solid;
  transition: all 0.3s;
}

.status-display.open {
  border-color: #27ae60;
  color: #27ae60;
  background: rgba(39, 174, 96, 0.1);
  box-shadow: 0 0 20px rgba(39, 174, 96, 0.2);
}

.status-display.closed {
  border-color: #e74c3c;
  color: #e74c3c;
  background: rgba(231, 76, 60, 0.1);
  box-shadow: 0 0 20px rgba(231, 76, 60, 0.2);
}

.status-icon {
  font-size: 2.5rem;
  margin-bottom: 8px;
}

.status-text {
  font-size: 1.2rem;
  font-weight: 900;
  letter-spacing: 1px;
}

/* Switch Styles */
.switch {
  position: relative;
  display: inline-block;
  width: 60px;
  height: 34px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  transition: 0.4s;
}

.slider:before {
  position: absolute;
  content: "";
  height: 26px;
  width: 26px;
  left: 4px;
  bottom: 4px;
  background-color: white;
  transition: 0.4s;
}

input:checked + .slider {
  background-color: #2196f3;
}

input:focus + .slider {
  box-shadow: 0 0 1px #2196f3;
}

input:checked + .slider:before {
  transform: translateX(26px);
}

/* Rounded sliders */
.slider.round {
  border-radius: 34px;
}

.slider.round:before {
  border-radius: 50%;
}

input:checked + .slider {
  background-color: #27ae60;
}

input:disabled + .slider {
  opacity: 0.5;
  cursor: not-allowed;
}

.back-link-admin {
  display: block;
  text-align: center;
  padding: 20px;
  color: rgba(255, 255, 255, 0.4);
  text-decoration: none;
  font-size: 0.85rem;
  transition: color 0.3s;
}

.back-link-admin:hover {
  color: #2d9cdb;
}

@media (max-width: 600px) {
  .admin-header-inner {
    flex-direction: column;
    gap: 12px;
  }
  .shop-card {
    flex-direction: column;
    gap: 16px;
    /* text-align: center; Remove center alignment to keep form aligned left */
  }
}
.day-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.day-label {
  width: 60px;
  font-weight: bold;
}

.day-label label {
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.8);
  transition: color 0.3s;
}

.day-label label:hover {
  color: #fff;
}

/* Custom Checkbox */
.day-label input[type="checkbox"] {
  appearance: none;
  -webkit-appearance: none;
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.05);
  cursor: pointer;
  position: relative;
  transition: all 0.2s;
}

.day-label input[type="checkbox"]:checked {
  background: #27ae60;
  border-color: #27ae60;
}

.day-label input[type="checkbox"]:checked::after {
  content: "✔";
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #fff;
  font-size: 12px;
}

/* Time Inputs */
.time-inputs input[type="time"] {
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  color: #fff;
  padding: 6px 10px;
  font-family: inherit;
  font-size: 0.9rem;
  outline: none;
  transition: all 0.3s;
  cursor: pointer;
}

.time-inputs input[type="time"]:focus {
  border-color: #2d9cdb;
  box-shadow: 0 0 0 2px rgba(45, 156, 219, 0.2);
  background: rgba(0, 0, 0, 0.4);
}

/* Time picker icon color fix for webkit browsers */
.time-inputs input[type="time"]::-webkit-calendar-picker-indicator {
  filter: invert(1);
  opacity: 0.5;
  cursor: pointer;
  transition: opacity 0.3s;
}

.time-inputs input[type="time"]::-webkit-calendar-picker-indicator:hover {
  opacity: 1;
}

.separator {
  color: rgba(255, 255, 255, 0.3);
  font-weight: bold;
}
</style>
