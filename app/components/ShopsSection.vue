<template>
  <section id="shops" class="section shops-section">
    <div class="container">
      <h2 class="section-title text-center">洋野町のお店紹介</h2>

      <!-- Supabase Data -->
      <div v-if="shops.length > 0" class="shop-grid">
        <NuxtLink
          v-for="shop in shops"
          :key="shop.id"
          :to="getShopLink(shop.name)"
          class="shop-card-link"
        >
          <div class="shop-item">
            <div class="shop-item-image" v-if="shop.image_url">
              <img :src="shop.image_url" :alt="shop.name" />
            </div>
            <div class="shop-item-image placeholder-img" v-else>
              <i class="fas fa-store"></i>
            </div>
            <div class="shop-item-content">
              <h3>{{ shop.name }}</h3>
              <p v-if="shop.description">{{ shop.description }}</p>
              <span
                :class="[
                  'shop-status-badge',
                  getShopStatus(shop).isOpen ? 'status-open' : 'status-closed',
                ]"
              >
                <i
                  :class="
                    getShopStatus(shop).isOpen
                      ? 'fas fa-door-open'
                      : 'fas fa-door-closed'
                  "
                ></i>
                {{ getShopStatus(shop).text }}
              </span>
            </div>
          </div>
        </NuxtLink>
      </div>

      <!-- Fallback: Static Shop Cards -->
      <div v-else class="shop-grid">
        <NuxtLink to="/shops/kamefuku" class="shop-card-link">
          <div class="shop-item">
            <div class="shop-item-image">
              <img src="/images/unnamed.webp" alt="かめふく" />
            </div>
            <div class="shop-item-content">
              <h3>かめふく</h3>
              <p>
                洋野町で愛される老舗飲食店。地元の新鮮な食材を活かした料理が自慢。
              </p>
            </div>
          </div>
        </NuxtLink>
      </div>

      <div class="text-center" style="margin-top: 24px">
        <NuxtLink to="/login" class="shop-manage-link">
          <i class="fas fa-user-lock"></i> 店舗管理者はこちら
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
const { getShopStatus } = useShopStatus();

const supabase = useSupabaseClient();
const shops = ref([]);

const shopSlugMap = {
  かめふく: "kamefuku",
  なかの食堂: "nakano-shokudo",
  喜利屋: "kiriya",
  はまなす亭: "hamanasu-tei",
  かめふく旬魚旬菜: "kamefuku", // Handle variation just in case
};

const getShopLink = (name) => {
  // Normalize header or full name if needed, but DB name is key
  // Try direct match first
  if (shopSlugMap[name]) return `/shops/${shopSlugMap[name]}`;

  // Clean up name if it has extra chars (optional)
  return "#";
};

const fetchShops = async () => {
  const { data, error } = await supabase
    .from("shops")
    .select("*")
    .order("name");

  if (!error && data) {
    shops.value = data;
  }
};

onMounted(() => {
  fetchShops();
});
</script>

<style scoped>
.shop-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
  margin-top: 32px;
}

.shop-item {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  overflow: hidden;
  transition:
    transform 0.3s,
    border-color 0.3s;
}

.shop-item:hover {
  transform: translateY(-4px);
  border-color: rgba(255, 255, 255, 0.2);
}

.shop-item-image {
  width: 100%;
  height: 160px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.03);
}

.shop-item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.placeholder-img {
  display: flex;
  align-items: center;
  justify-content: center;
}

.placeholder-img i {
  font-size: 2.5rem;
  color: rgba(255, 255, 255, 0.15);
}

.shop-item-content {
  padding: 16px;
}

.shop-item-content h3 {
  font-size: 1.1rem;
  color: #fff;
  margin-bottom: 8px;
}

.shop-item-content p {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: 12px;
}

.shop-status-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 0.8rem;
  font-weight: 700;
}

.status-open {
  background: rgba(39, 174, 96, 0.15);
  color: #27ae60;
  border: 1px solid rgba(39, 174, 96, 0.3);
}

.status-closed {
  background: rgba(231, 76, 60, 0.15);
  color: #e74c3c;
  border: 1px solid rgba(231, 76, 60, 0.3);
}

.shop-card-link {
  text-decoration: none;
  color: inherit;
  display: block;
}

.shop-manage-link {
  display: inline-block;
  color: rgba(255, 255, 255, 0.4);
  text-decoration: none;
  font-size: 0.8rem;
  transition: color 0.3s;
  padding: 8px 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
}

.shop-manage-link:hover {
  color: #2d9cdb;
  border-color: rgba(45, 156, 219, 0.3);
}
</style>
