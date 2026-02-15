<template>
  <div class="shop-detail-page">
    <header class="shop-detail-header">
      <NuxtLink to="/" class="back-btn">
        <i class="fas fa-arrow-left"></i> トップに戻る
      </NuxtLink>
    </header>

    <div class="shop-hero">
      <img
        src="/images/unnamed.webp"
        alt="かめふく外観"
        class="shop-hero-img"
      />
      <div class="shop-hero-overlay">
        <div class="hero-title-row">
          <h1>かめふく</h1>
          <span
            v-if="shopData"
            :class="[
              'status-badge',
              getShopStatus(shopData).isOpen ? 'status-open' : 'status-closed',
            ]"
          >
            <i
              :class="
                getShopStatus(shopData).isOpen
                  ? 'fas fa-door-open'
                  : 'fas fa-door-closed'
              "
            ></i>
            {{ getShopStatus(shopData).text }}
          </span>
        </div>
        <p class="shop-tagline">洋野町の味を届ける老舗飲食店</p>
      </div>
    </div>

    <main class="shop-detail-main">
      <div class="shop-container">
        <!-- About -->
        <section id="about" class="shop-section">
          <h2><i class="fas fa-utensils"></i> お店について</h2>
          <p>
            洋野町で愛される「かめふく」は、地元の新鮮な食材を活かした料理が自慢の飲食店です。
            三陸の海の幸や地元産の野菜をふんだんに使ったメニューで、
            訪れるたびに洋野町の豊かな食文化を味わうことができます。
          </p>
          <p>
            温かい雰囲気の店内では、ご家族連れからお一人様まで、
            どなたでもゆっくりとお食事をお楽しみいただけます。
          </p>
        </section>

        <!-- Menu Highlights -->
        <section id="menu" class="shop-section">
          <h2><i class="fas fa-book-open"></i> お品書き</h2>
          <p class="menu-note">
            ※メニュー名をクリックすると写真が表示されます（一部メニューのみ）
          </p>

          <!-- Teishoku (Set Meals) -->
          <div class="menu-category">
            <h3><i class="fas fa-utensils"></i> 定食・丼</h3>
            <div class="menu-list">
              <div
                v-for="(item, index) in teishokuMenu"
                :key="index"
                class="menu-list-item"
                :class="{ 'has-image': item.image }"
                @click="openImageModal(item)"
              >
                <div class="name-container">
                  <span class="name">{{ item.name }}</span>
                  <i
                    v-if="item.image"
                    class="fas fa-camera menu-camera-icon"
                  ></i>
                </div>
                <span class="dots"></span>
                <span class="price">{{ item.price }}</span>
              </div>
            </div>
          </div>

          <!-- A la Carte / Grand Menu -->
          <div class="menu-category-grid">
            <div
              v-for="(category, catIndex) in otherCategories"
              :key="catIndex"
              class="menu-category-card"
            >
              <h3><i :class="category.icon"></i> {{ category.title }}</h3>
              <ul>
                <li
                  v-for="(item, itemIndex) in category.items"
                  :key="itemIndex"
                >
                  <div
                    class="name-wrapper"
                    @click="item.image ? openImageModal(item) : null"
                    :class="{ clickable: item.image }"
                  >
                    <span class="name">{{ item.name }}</span>
                    <i
                      v-if="item.image"
                      class="fas fa-camera small-camera-icon"
                    ></i>
                  </div>
                  <span class="dots"></span>
                  <span class="price">{{ item.price }}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <!-- Info -->
        <section id="info" class="shop-section info-section">
          <h2><i class="fas fa-info-circle"></i> 店舗情報</h2>
          <div class="info-grid">
            <div class="info-item">
              <span class="info-label">営業時間</span>
              <span class="info-value">11:00 ～ 20:00</span>
            </div>
            <div class="info-item">
              <span class="info-label">定休日</span>
              <span class="info-value">不定休</span>
            </div>
            <div class="info-item">
              <span class="info-label">電話番号</span>
              <span class="info-value">0194-65-5559</span>
            </div>
            <div class="info-item">
              <span class="info-label">駐車場</span>
              <span class="info-value">あり</span>
            </div>
          </div>
        </section>

        <!-- Map Placeholder -->
        <section id="access" class="shop-section">
          <h2><i class="fas fa-map-marker-alt"></i> アクセス</h2>
          <div class="map-container">
            <iframe
              src="https://www.google.com/maps?q=%E3%81%8B%E3%82%81%E3%81%B5%E3%81%8F+%E6%B4%8B%E9%87%8E%E7%94%BA&output=embed"
              width="100%"
              height="400"
              style="border: 0; border-radius: 12px"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </section>
      </div>
    </main>

    <footer class="shop-detail-footer">
      <NuxtLink to="/" class="back-link-bottom">
        <i class="fas fa-home"></i> トップページに戻る
      </NuxtLink>
    </footer>

    <!-- Image Modal -->
    <MenuImageModal
      :is-open="modalState.isOpen"
      :image="modalState.image"
      :name="modalState.name"
      :price="modalState.price"
      @close="closeModal"
    />
  </div>
</template>

<script setup>
import { reactive } from "vue";
const supabase = useSupabaseClient();
const { getShopStatus } = useShopStatus();

const { data: shopData } = useLazyFetch("/api/shop-status/kamefuku");

// Menu Data
const teishokuMenu = [
  { name: "海鮮丼", price: "3,000円", image: "" }, // Waiting for real image
  { name: "エビフライ定食", price: "1,900円", image: "" },
  { name: "刺身定食（四点盛り）", price: "1,800円", image: "" },
  { name: "天婦羅定食", price: "1,500円", image: "" },
  { name: "縞ほっけ焼き定食", price: "1,500円", image: "" },
  { name: "生帆立丼", price: "1,500円", image: "" },
  { name: "サーモン刺定食", price: "1,500円", image: "" },
  { name: "赤魚焼き定食", price: "1,300円", image: "" },
];

const otherCategories = [
  {
    title: "おすすめ",
    icon: "fas fa-thumbs-up",
    items: [{ name: "お造り盛り合わせ", price: "2,000円〜", image: "" }],
  },
  {
    title: "焼き物",
    icon: "fas fa-fire",
    items: [
      { name: "厚焼き玉子", price: "500円" },
      { name: "赤魚塩焼き", price: "800円" },
      { name: "縞ほっけ塩焼き", price: "1,000円" },
      { name: "海老七味焼き2尾", price: "600円" },
      { name: "手羽先塩胡椒焼き", price: "600円" },
      { name: "鳥塩焼き", price: "800円" },
      { name: "豚バラ柚子胡椒焼き", price: "750円" },
    ],
  },
  {
    title: "揚げ物",
    icon: "fas fa-oil-can",
    items: [
      { name: "揚げ出し豆腐", price: "500円" },
      { name: "天麩羅盛り合わせ", price: "1,200円" },
      { name: "ちくわ磯辺揚げ", price: "450円" },
      { name: "鳥唐揚げ", price: "900円" },
      { name: "海老フライ", price: "1,300円" },
      { name: "れんこんチップス", price: "450円" },
      { name: "もっちりチーズ揚げ", price: "500円" },
      { name: "チーズベーコン包み揚げ", price: "450円" },
      { name: "ポテトフライ", price: "450円" },
      { name: "ウインナー", price: "450円" },
    ],
  },
  {
    title: "炒め物",
    icon: "fas fa-stroopwafel",
    items: [
      { name: "鮑バター炒め", price: "1,400円" },
      { name: "帆立バター炒め", price: "1,200円" },
      { name: "イカバター炒め", price: "800円" },
    ],
  },
  {
    title: "ご飯物",
    icon: "fas fa-rice-bowl",
    items: [
      { name: "おにぎり（鮭・梅・昆布）", price: "各200円" },
      { name: "焼きおにぎり", price: "200円" },
      { name: "お茶漬け（鮭・梅）", price: "各450円" },
      { name: "雑炊", price: "500円" },
    ],
  },
  {
    title: "一品・漬物",
    icon: "fas fa-carrot",
    items: [
      { name: "野菜サラダ", price: "550円" },
      { name: "野菜スティック", price: "500円" },
      { name: "きゅうり一本漬け", price: "250円" },
      { name: "キムチ", price: "300円" },
      { name: "漬物盛り合わせ", price: "550円" },
    ],
  },
];

// Modal Logic
const modalState = reactive({
  isOpen: false,
  image: "",
  name: "",
  price: "",
});

const openImageModal = (item) => {
  if (item.image) {
    modalState.image = item.image;
    modalState.name = item.name;
    modalState.price = item.price;
    modalState.isOpen = true;
  }
};

const closeModal = () => {
  modalState.isOpen = false;
};
</script>

<style scoped>
.shop-detail-page {
  min-height: 100vh;
}

.shop-hero,
.shop-detail-main {
  background: linear-gradient(135deg, #1f1d2b 0%, #252336 100%);
}

.shop-detail-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 100;
  padding: 16px 24px;
  background: rgba(31, 29, 43, 0.8);
  backdrop-filter: blur(10px);
}

.back-btn {
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.3s;
}

.back-btn:hover {
  color: #2d9cdb;
}

.shop-hero {
  position: relative;
  width: 100%;
  height: 50vh;
  overflow: hidden;
}

.shop-hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.6);
}

.shop-hero-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 40px;
  background: linear-gradient(to top, rgba(31, 29, 43, 1) 0%, transparent 100%);
}

.shop-hero-overlay h1 {
  font-family: "Zen Old Mincho", serif;
  font-size: 2.5rem;
  margin-bottom: 8px;
}

.hero-title-row {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 700;
  white-space: nowrap;
}

.status-open {
  background: rgba(39, 174, 96, 0.2);
  color: #27ae60;
  border: 1px solid rgba(39, 174, 96, 0.4);
}

.status-closed {
  background: rgba(231, 76, 60, 0.2);
  color: #e74c3c;
  border: 1px solid rgba(231, 76, 60, 0.4);
}

.shop-tagline {
  color: rgba(255, 255, 255, 0.6);
  font-size: 1rem;
}

.shop-detail-main {
  padding: 40px 20px;
}

.shop-container {
  max-width: 800px;
  margin: 0 auto;
}

.shop-section {
  margin-bottom: 48px;
}

.shop-section h2 {
  font-family: "Noto Sans JP", sans-serif;
  font-size: 1.3rem;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.shop-section h2 i {
  color: #2d9cdb;
  margin-right: 8px;
}

.shop-section p {
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.9;
  font-size: 0.95rem;
  margin-bottom: 12px;
}

.menu-note {
  font-size: 0.8rem !important;
  color: rgba(255, 255, 255, 0.5) !important;
  margin-bottom: 24px !important;
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
}

.menu-item {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 24px;
  text-align: center;
  transition:
    transform 0.3s,
    border-color 0.3s;
}

.menu-item:hover {
  transform: translateY(-4px);
  border-color: rgba(45, 156, 219, 0.3);
}

.menu-icon {
  font-size: 2rem;
  color: #27ae60;
  margin-bottom: 12px;
}

.menu-item h3 {
  font-size: 1.1rem;
  margin-bottom: 8px;
}

.menu-item p {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.5);
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

.info-item {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.info-label {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.4);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.info-value {
  font-size: 1rem;
  color: #fff;
}

.map-placeholder {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 40px;
  text-align: center;
  color: rgba(255, 255, 255, 0.3);
}

.map-placeholder i {
  font-size: 2rem;
  margin-bottom: 12px;
  display: block;
}

.shop-detail-footer {
  text-align: center;
  padding: 32px 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.back-link-bottom {
  color: rgba(255, 255, 255, 0.4);
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.3s;
}

.back-link-bottom:hover {
  color: #2d9cdb;
}

/* Menu Layout */
.menu-category {
  margin-bottom: 40px;
}

.menu-category h3 {
  font-size: 1.2rem;
  color: #fff;
  border-bottom: 1px solid rgba(196, 149, 106, 0.3);
  padding-bottom: 10px;
  margin-bottom: 20px;
  font-family: "Zen Old Mincho", serif;
}

.menu-category h3 i {
  color: #c4956a;
  margin-right: 8px;
}

.menu-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 16px 32px;
}

.menu-list-item {
  display: flex;
  align-items: center; /* V-Align Center */
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 8px;
  transition: background 0.2s;
  cursor: default;
}

.menu-list-item.has-image {
  cursor: pointer;
}

.menu-list-item.has-image:hover {
  background: rgba(255, 255, 255, 0.08);
}

.name-container {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.menu-camera-icon {
  font-size: 0.9rem;
  color: #c4956a;
  opacity: 0.8;
}

.menu-list-item .name {
  font-size: 1rem;
  font-weight: 500;
}

.menu-list-item .dots {
  flex-grow: 1;
  border-bottom: 2px dotted rgba(255, 255, 255, 0.3);
  margin: 0 8px;
  opacity: 0.5;
  height: 0;
}

.menu-list-item .price {
  font-size: 1rem;
  color: #c4956a;
  font-family: "Zen Old Mincho", serif;
  flex-shrink: 0;
}

/* Grand Menu Grid */
.menu-category-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
}

.menu-category-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 24px;
}

.menu-category-card h3 {
  font-size: 1.1rem;
  color: #c4956a;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  border-bottom: 1px dashed rgba(255, 255, 255, 0.1);
  padding-bottom: 8px;
}

.menu-category-card ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.menu-category-card li {
  display: flex;
  align-items: center; /* V-Align Center */
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.8);
  padding: 8px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.menu-category-card li:last-child {
  border-bottom: none;
}

.name-wrapper {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.name-wrapper.clickable {
  cursor: pointer;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
  text-decoration-color: rgba(255, 255, 255, 0.3);
}

.name-wrapper.clickable:hover {
  text-decoration-color: #c4956a;
  color: #c4956a;
}

.small-camera-icon {
  font-size: 0.8rem;
  color: #c4956a;
}

.menu-category-card li .dots {
  flex-grow: 1;
  border-bottom: 2px dotted rgba(255, 255, 255, 0.3);
  margin: 0 6px;
  opacity: 0.4;
  height: 0;
}

.menu-category-card li .price {
  flex-shrink: 0;
  color: #c4956a;
  font-family: "Zen Old Mincho", serif;
}

@media (max-width: 600px) {
  .shop-hero-overlay h1 {
    font-size: 1.8rem;
  }
  .menu-grid {
    grid-template-columns: 1fr;
  }
}
</style>
