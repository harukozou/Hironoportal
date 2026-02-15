<template>
  <div class="shop-detail-page">
    <header class="shop-detail-header">
      <NuxtLink to="/" class="back-btn">
        <i class="fas fa-arrow-left"></i> トップに戻る
      </NuxtLink>
    </header>

    <div class="shop-hero">
      <img
        src="/images/nakano_shokudo.jpg"
        alt="なかの食堂 外観"
        class="shop-hero-img"
      />
      <div class="shop-hero-overlay">
        <div class="hero-title-row">
          <h1>なかの食堂</h1>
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
        <p class="shop-tagline">洋野町民に愛される、ボリューム満点の定食屋</p>
      </div>
    </div>

    <main class="shop-detail-main">
      <div class="shop-container">
        <!-- About -->
        <section id="about" class="shop-section">
          <h2><i class="fas fa-utensils"></i> お店について</h2>
          <p>
            「なかの食堂」は、地元洋野町で長年愛され続けている定食屋です。
            ラーメン、丼もの、定食など、豊富なメニューと変わらない味で、
            お腹も心も満たしてくれる温かいお店です。
          </p>
          <p>
            お昼時は地元の方々で賑わい、活気あふれる店内で
            自慢の料理をお楽しみいただけます。
          </p>
        </section>

        <!-- Menu Highlights -->
        <section id="menu" class="shop-section">
          <h2><i class="fas fa-book-open"></i> お品書き</h2>

          <!-- Ramen -->
          <div class="menu-category">
            <h3><i class="fas fa-bowl-food"></i> らーめん</h3>
            <div class="menu-list">
              <div class="menu-list-item">
                <span class="name">らーめん</span>
                <span class="dots"></span>
                <span class="price">500円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">味噌らーめん</span>
                <span class="dots"></span>
                <span class="price">730円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">五目らーめん</span>
                <span class="dots"></span>
                <span class="price">730円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">磯らーめん</span>
                <span class="dots"></span>
                <span class="price">850円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">ざる中華</span>
                <span class="dots"></span>
                <span class="price">550円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">冷やし中華</span>
                <span class="dots"></span>
                <span class="price">730円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">焼きそば</span>
                <span class="dots"></span>
                <span class="price">630円</span>
              </div>
            </div>
          </div>

          <!-- Rice Bowls (Don-mono) -->
          <div class="menu-category">
            <h3><i class="fas fa-bowl-rice"></i> 丼もの</h3>
            <div class="menu-list">
              <div class="menu-list-item">
                <span class="name">親子丼</span>
                <span class="dots"></span>
                <span class="price">730円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">かつ丼</span>
                <span class="dots"></span>
                <span class="price">780円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">ホタテ丼</span>
                <span class="dots"></span>
                <span class="price">750円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">ウニ丼</span>
                <span class="dots"></span>
                <span class="price">1,750円</span>
              </div>
            </div>
          </div>

          <div class="menu-category-grid">
            <!-- Rice Dishes (Meshi-mono) -->
            <div class="menu-category-card">
              <h3><i class="fas fa-rice-bowl"></i> 飯もの</h3>
              <ul>
                <li>
                  <span class="name">カレーライス</span
                  ><span class="dots"></span><span class="price">630円</span>
                </li>
                <li>
                  <span class="name">カツカレー</span><span class="dots"></span
                  ><span class="price">780円</span>
                </li>
                <li>
                  <span class="name">炒飯</span><span class="dots"></span
                  ><span class="price">650円</span>
                </li>
                <li>
                  <span class="name">半ライス</span><span class="dots"></span
                  ><span class="price">100円</span>
                </li>
                <li>
                  <span class="name">おにぎり（鮭・梅・キューちゃん）</span
                  ><span class="dots"></span><span class="price">120円</span>
                </li>
              </ul>
            </div>

            <!-- Udon / Soba -->
            <div class="menu-category-card">
              <h3><i class="fas fa-wheat-awn"></i> うどん・そば</h3>
              <ul>
                <li>
                  <span class="name">かけ</span><span class="dots"></span
                  ><span class="price">400円</span>
                </li>
                <li>
                  <span class="name">月見</span><span class="dots"></span
                  ><span class="price">450円</span>
                </li>
                <li>
                  <span class="name">天ぷら</span><span class="dots"></span
                  ><span class="price">450円</span>
                </li>
                <li>
                  <span class="name">ざるそば</span><span class="dots"></span
                  ><span class="price">550円</span>
                </li>
                <li>
                  <span class="name">鍋焼きうどん</span
                  ><span class="dots"></span><span class="price">730円</span>
                </li>
              </ul>
            </div>

            <!-- Teishoku (Set Meals) -->
            <div class="menu-category-card">
              <h3><i class="fas fa-utensils"></i> 定食</h3>
              <ul>
                <li>
                  <span class="name">野菜炒め定食</span
                  ><span class="dots"></span><span class="price">800円</span>
                </li>
                <li>
                  <span class="name">焼肉定食</span><span class="dots"></span
                  ><span class="price">1,000円</span>
                </li>
                <li>
                  <span class="name">カツ定食</span><span class="dots"></span
                  ><span class="price">1,100円</span>
                </li>
              </ul>
            </div>

            <!-- Others -->
            <div class="menu-category-card">
              <h3><i class="fas fa-ellipsis"></i> そのほか</h3>
              <ul>
                <li>
                  <span class="name">日替わり弁当</span
                  ><span class="dots"></span><span class="price">600円〜</span>
                </li>
                <li>
                  <span class="name">瓶ビール（中）</span
                  ><span class="dots"></span><span class="price">550円</span>
                </li>
              </ul>
            </div>
          </div>

          <p
            style="
              text-align: right;
              margin-top: 10px;
              font-size: 0.8rem;
              color: rgba(255, 255, 255, 0.5);
            "
          >
            表示は全て税込価格です
          </p>
        </section>

        <!-- Info -->
        <section id="info" class="shop-section info-section">
          <h2><i class="fas fa-info-circle"></i> 店舗情報</h2>
          <div class="info-grid">
            <div class="info-item">
              <span class="info-label">住所</span>
              <span class="info-value">洋野町種市 23-25-109</span>
            </div>
            <div class="info-item">
              <span class="info-label">電話番号</span>
              <span class="info-value">0194-65-2003</span>
            </div>
            <div class="info-item">
              <span class="info-label">仕出し</span>
              <span class="info-value">お料理・お弁当 承ります</span>
            </div>
          </div>
        </section>

        <!-- Map -->
        <section id="access" class="shop-section">
          <h2><i class="fas fa-map-marker-alt"></i> アクセス</h2>
          <div class="map-container">
            <iframe
              src="https://www.google.com/maps?q=なかの食堂+洋野町&output=embed"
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
  </div>
</template>

<script setup>
const supabase = useSupabaseClient();
const { getShopStatus } = useShopStatus();

const { data: shopData } = useLazyFetch("/api/shop-status/nakano-shokudo");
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
}

.menu-list-item:hover {
  background: rgba(255, 255, 255, 0.06);
}

.menu-list-item .name {
  font-size: 1rem;
  font-weight: 500;
  flex-shrink: 0;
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

.menu-category-card li .name {
  flex-shrink: 0;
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
