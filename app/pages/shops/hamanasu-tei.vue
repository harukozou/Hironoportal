<template>
  <div class="shop-detail-page">
    <header class="shop-detail-header">
      <NuxtLink to="/" class="back-btn">
        <i class="fas fa-arrow-left"></i> トップに戻る
      </NuxtLink>
    </header>

    <div class="shop-hero">
      <img
        src="/images/hamanasu_tei_exterior.jpg"
        alt="はまなす亭 外観"
        class="shop-hero-img"
      />
      <div class="shop-hero-overlay">
        <div class="hero-title-row">
          <h1>はまなす亭</h1>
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
        <p class="shop-tagline">
          こだわりの郷土の味を皆様へ。洋野町特産の「天然ほや」や「うに」が味わえます。
        </p>
      </div>
    </div>

    <main class="shop-detail-main">
      <div class="shop-container">
        <!-- About -->
        <section id="about" class="shop-section">
          <h2><i class="fas fa-utensils"></i> お店について</h2>
          <p>
            「はまなす亭」は、洋野町産の新鮮な食材にこだわったお食事処です。
            特に「天然ほや」を使った料理が自慢で、ほやづくし膳やほやラーメンなど,
            ここでしか味わえないメニューを豊富に取り揃えています。
          </p>
          <p>
            うにのシーズンには、絶品の「うに丼」や「生うに丼」も提供。
            海を眺めながら、北三陸の味覚を存分にお楽しみください。
          </p>
        </section>

        <!-- Menu Highlights -->
        <section id="menu" class="shop-section">
          <h2><i class="fas fa-book-open"></i> お品書き</h2>
          <p class="menu-note">
            ※メニュー名をクリックすると写真が表示されます（一部メニューのみ）
          </p>

          <!-- Recommended / Specialty -->
          <div class="menu-category">
            <h3><i class="fas fa-thumbs-up"></i> おすすめ・名物</h3>
            <div class="menu-list">
              <div
                v-for="(item, index) in specialtyMenu"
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

          <div class="menu-category-grid">
            <div
              v-for="(category, catIndex) in menuCategories"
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
                    :class="{ clickable: item.image, 'is-note': item.isNote }"
                  >
                    <span class="name">{{ item.name }}</span>
                    <i
                      v-if="item.image"
                      class="fas fa-camera small-camera-icon"
                    ></i>
                  </div>
                  <template v-if="!item.isNote">
                    <span class="dots"></span>
                    <span class="price">{{ item.price }}</span>
                  </template>
                </li>
              </ul>
            </div>
          </div>
          <p class="price-notice">表示は税込価格です</p>
        </section>

        <!-- Info -->
        <section id="info" class="shop-section info-section">
          <h2><i class="fas fa-info-circle"></i> 店舗情報</h2>
          <div class="info-grid">
            <div class="info-item">
              <span class="info-label">営業時間</span>
              <span class="info-value">11:00 ～ 14:45 (L.O.)</span>
            </div>
            <div class="info-item">
              <span class="info-label">定休日</span>
              <span class="info-value">火曜日（祝日の場合は翌日に振替）</span>
            </div>
            <div class="info-item">
              <span class="info-label">電話番号</span>
              <span class="info-value">0194-65-2981</span>
            </div>
            <div class="info-item">
              <span class="info-label">宿泊</span>
              <span class="info-value"
                >簡易宿泊所「ゲストハウスはまなす亭」併設</span
              >
            </div>
          </div>
        </section>

        <!-- Map Placeholder -->
        <section id="access" class="shop-section">
          <h2><i class="fas fa-map-marker-alt"></i> アクセス</h2>
          <div class="map-container">
            <iframe
              src="https://www.google.com/maps?q=はまなす亭+洋野町&output=embed"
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

const { data: shopData } = useLazyFetch("/api/shop-status/hamanasu-tei");

// Menu Data
const specialtyMenu = [
  {
    name: "ほやづくし膳 （ほやめし・お吸い物・刺身・焼き・フライ・キムチ）",
    price: "3,800円",
    image: "/images/hoyadukushi01.jpg",
  },
  {
    name: "塩ウニのっけごはん （当店自慢！洋野町産のウニ使用）",
    price: "2,500円",
    image: "",
  },
  {
    name: "浜うどんとうに飯セット （カニ爪入り塩味うどん）",
    price: "1,500円",
    image: "",
  },
  {
    name: "いちご煮ラーメン （地誌「じゃらん」掲載！）",
    price: "3,000円",
    image: "",
  },
  { name: "海鮮ラーメン （海の幸たっぷり）", price: "2,000円", image: "" },
  { name: "ほやラーメン （当店ナンバーワン！）", price: "1,000円", image: "" },
];

const menuCategories = [
  {
    title: "丼物",
    icon: "fas fa-bowl-rice",
    items: [
      { name: "うに丼（卵とじ）", price: "1,800円" },
      { name: "うにめかぶ丼", price: "1,500円" },
      { name: "いくら丼", price: "2,300円" },
      { name: "親子丼", price: "800円" },
      { name: "かつ丼", price: "1,000円" },
      { name: "牛バラ焼き丼", price: "950円" },
      { name: "※ごはん大盛プラス100円", price: "", isNote: true },
    ],
  },
  {
    title: "麺類",
    icon: "fas fa-bowl-food",
    items: [
      { name: "うにワンタンラーメン", price: "1,000円" },
      { name: "めかぶラーメン", price: "950円" },
      { name: "イカあんかけラーメン", price: "1,000円" },
      { name: "味噌ラーメン", price: "950円" },
      { name: "とんこつラーメン", price: "900円" },
      { name: "ラーメン", price: "650円" },
      { name: "醤油チャーシュー麺", price: "1,000円" },
      { name: "塩チャーシュー麺", price: "1,000円" },
      { name: "味噌チャーシュー麺", price: "1,000円" },
      { name: "※麺大盛プラス100円", price: "", isNote: true },
    ],
  },
  {
    title: "カレー・パスタ・ピラフ",
    icon: "fas fa-utensils",
    items: [
      { name: "ビーフカレー", price: "700円" },
      { name: "イカ唐カレー", price: "1,100円" },
      { name: "うにパスタ", price: "2,800円" },
      { name: "ほやパスタ", price: "1,800円" },
      { name: "うにピラフ", price: "1,500円" },
      { name: "ほやピラフ", price: "1,500円" },
      { name: "帆立ピラフ", price: "1,500円" },
    ],
  },
  {
    title: "ごはんもの・定食",
    icon: "fas fa-rice-bowl",
    items: [
      { name: "からあげ定食", price: "950円" },
      { name: "糠漬けサバ焼き定食", price: "1,100円" },
      { name: "ほや塩おにぎり", price: "350円" },
      { name: "うに飯", price: "500円" },
      { name: "ほや飯", price: "500円" },
      { name: "ライス", price: "200円" },
      { name: "半ライス", price: "150円" },
    ],
  },
  {
    title: "夏季限定 冷やしメニュー",
    icon: "fas fa-sun",
    items: [
      { name: "冷やしホヤめかラーメン", price: "1,300円" },
      { name: "冷やチャー（冷やし醤油チャーシュー麺）", price: "1,000円" },
    ],
  },
  {
    title: "お子様メニュー",
    icon: "fas fa-child",
    items: [
      { name: "プレートA（とり唐・サラダ・ごはん・ジュース）", price: "800円" },
      {
        name: "プレートB（甘口カレー・サラダ・ごはん・ジュース）",
        price: "800円",
      },
    ],
  },
  {
    title: "単品",
    icon: "fas fa-fish",
    items: [
      { name: "ホヤ刺し", price: "800円" },
      { name: "いちご煮", price: "2,000円" },
    ],
  },
  {
    title: "お飲み物",
    icon: "fas fa-glass-water",
    items: [
      { name: "秋ビール", price: "550円" },
      { name: "生ビール", price: "650円" },
      { name: "お酒", price: "800円" },
      { name: "レモンサワー", price: "600円" },
      { name: "ハイボール", price: "600円" },
      { name: "コーラ", price: "300円" },
      { name: "オレンジジュース", price: "280円" },
      { name: "ジンジャーエール", price: "300円" },
      { name: "ウーロン茶", price: "280円" },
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
  align-items: center;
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
  max-width: 70%;
}

.menu-camera-icon {
  font-size: 0.9rem;
  color: #c4956a;
  opacity: 0.8;
}

.menu-list-item .name {
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.4;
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

/* Category Grid */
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
  align-items: center;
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
  max-width: 80%;
}

.name-wrapper .name {
  line-height: 1.4;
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

.name-wrapper.is-note {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.4);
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

.price-notice {
  text-align: right;
  margin-top: 10px;
  font-size: 0.8rem;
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

@media (max-width: 600px) {
  .shop-hero-overlay h1 {
    font-size: 1.8rem;
  }
  .menu-category-grid {
    grid-template-columns: 1fr;
  }
}
</style>
