<template>
  <div class="shop-detail-page">
    <header class="shop-detail-header">
      <NuxtLink to="/" class="back-btn">
        <i class="fas fa-arrow-left"></i> トップに戻る
      </NuxtLink>
    </header>

    <div class="shop-hero">
      <img
        src="/images/kiriya_exterior.jpg"
        alt="喜利屋 外観"
        class="shop-hero-img"
      />
      <div class="shop-hero-overlay">
        <div class="hero-title-row">
          <h1>喜利屋</h1>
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
        <p class="shop-tagline">地元で愛される、多彩なメニューが自慢の食事処</p>
      </div>
    </div>

    <main class="shop-detail-main">
      <div class="shop-container">
        <!-- About -->
        <section id="about" class="shop-section">
          <h2><i class="fas fa-utensils"></i> お店について</h2>
          <p>
            「喜利屋」は、新鮮な魚介類を使った定食から、ラーメン、カレー、洋食まで
            幅広いメニューを取り揃えたお食事処です。
            特に「いちご煮」や「北三陸定食」など、地元の特産品を活かした料理が人気です。
          </p>
          <p>
            落ち着いた和の雰囲気の店内で、ゆっくりとお食事をお楽しみいただけます。
            宴会や仕出しも承っております。
          </p>
        </section>

        <!-- Menu Highlights -->
        <section id="menu" class="shop-section">
          <h2><i class="fas fa-book-open"></i> お品書き</h2>

          <!-- Recommended -->
          <div class="menu-category">
            <h3><i class="fas fa-thumbs-up"></i> おすすめメニュー</h3>
            <div class="menu-list">
              <div class="menu-list-item">
                <span class="name">喜利屋重（ウニ・あわび卵とじ）</span>
                <span class="dots"></span>
                <span class="price">1,500円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">天然ヒラメの漬け丼</span>
                <span class="dots"></span>
                <span class="price">1,500円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">北三陸定食（焼魚・刺身他）</span>
                <span class="dots"></span>
                <span class="price">2,200円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">ほたて定食（刺身・フライ・ほたて焼き）</span>
                <span class="dots"></span>
                <span class="price">2,200円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">恩石定食（焼肉丼重・ほたて焼き）</span>
                <span class="dots"></span>
                <span class="price">2,200円</span>
              </div>
            </div>
            <div class="menu-list" style="margin-top: 20px">
              <div class="menu-list-item">
                <span class="name">海鮮丼</span>
                <span class="dots"></span>
                <span class="price">2,000円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">海老重</span>
                <span class="dots"></span>
                <span class="price">1,500円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">カツ重（みそ汁・おしんこ・小鉢）</span>
                <span class="dots"></span>
                <span class="price">1,000円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">天丼</span>
                <span class="dots"></span>
                <span class="price">1,500円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">生うに丼（うに漁の時期のみ）</span>
                <span class="dots"></span>
                <span class="price">時価</span>
              </div>
            </div>
          </div>

          <!-- Set Meals (Teishoku) -->
          <div class="menu-category">
            <h3><i class="fas fa-utensils"></i> 定食</h3>
            <div class="menu-list">
              <div class="menu-list-item">
                <span class="name"
                  >喜利屋定食（刺身・天ぷら・うに小鉢・焼魚）</span
                >
                <span class="dots"></span>
                <span class="price">4,500円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">磯定食（刺身盛り合わせ・小鉢・焼魚）</span>
                <span class="dots"></span>
                <span class="price">3,000円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">焼肉定食（牛バラ）</span>
                <span class="dots"></span>
                <span class="price">1,800円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">海老フライ定食（単品 2,000円）</span>
                <span class="dots"></span>
                <span class="price">2,350円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">刺身定食</span>
                <span class="dots"></span>
                <span class="price">2,000円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">トンカツ定食（単品 1,300円）</span>
                <span class="dots"></span>
                <span class="price">1,600円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">うなぎ定食</span>
                <span class="dots"></span>
                <span class="price">3,000円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">カキフライ定食（単品 1,200円）</span>
                <span class="dots"></span>
                <span class="price">1,500円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">うな重</span>
                <span class="dots"></span>
                <span class="price">2,000円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">生姜焼き定食（単品 800円）</span>
                <span class="dots"></span>
                <span class="price">1,000円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">ダイヤ定食（天麩羅・お刺身）</span>
                <span class="dots"></span>
                <span class="price">2,200円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">ハンバーグ定食（単品 1,200円）</span>
                <span class="dots"></span>
                <span class="price">1,500円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">天ぷら定食</span>
                <span class="dots"></span>
                <span class="price">2,000円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">和風ハンバーグ定食（単品 1,200円）</span>
                <span class="dots"></span>
                <span class="price">1,500円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">チーズハンバーグ定食（単品 1,300円）</span>
                <span class="dots"></span>
                <span class="price">1,600円</span>
              </div>
              <div class="menu-list-item">
                <span class="name">ポークソテー定食（単品 1,300円）</span>
                <span class="dots"></span>
                <span class="price">1,600円</span>
              </div>
              <div class="menu-list-item">
                <div style="flex-direction: column; align-items: flex-start">
                  <span class="name">日替わりサービスランチ（コーヒー付）</span>
                  <span style="font-size: 0.8rem; color: #aaa"
                    >平日11時～午後2時まで 土・日・祝日は除きます</span
                  >
                </div>
                <span class="dots"></span>
                <span class="price">1,000円</span>
              </div>
            </div>
          </div>

          <div class="menu-category-grid">
            <!-- Noodles & Curry -->
            <div class="menu-category-card">
              <h3><i class="fas fa-bowl-food"></i> めん類・カレー</h3>
              <ul>
                <li>
                  <span class="name">海鮮ラーメン（海の幸7点入）</span
                  ><span class="dots"></span><span class="price">1,400円</span>
                </li>
                <li>
                  <span class="name">磯ラーメン</span><span class="dots"></span
                  ><span class="price">900円</span>
                </li>
                <li>
                  <span class="name">天然ほやラーメン（季節により生ほや）</span
                  ><span class="dots"></span><span class="price">1,200円</span>
                </li>
                <li>
                  <span class="name">シーフードピザ</span
                  ><span class="dots"></span><span class="price">1,300円</span>
                </li>
                <li>
                  <span class="name">ハンバーグカレー</span
                  ><span class="dots"></span><span class="price">1,300円</span>
                </li>
                <li>
                  <span class="name">海老フライカレー</span
                  ><span class="dots"></span><span class="price">1,500円</span>
                </li>
                <li>
                  <span class="name">カツカレー</span><span class="dots"></span
                  ><span class="price">1,200円</span>
                </li>
                <li>
                  <span class="name">チーズハンバーグカレー</span
                  ><span class="dots"></span><span class="price">1,400円</span>
                </li>
                <li>
                  <span class="name">カレーライス</span
                  ><span class="dots"></span><span class="price">650円</span>
                </li>
                <li>
                  <span class="name">ナポリタン</span><span class="dots"></span
                  ><span class="price">900円</span>
                </li>
              </ul>
            </div>

            <!-- A la carte -->
            <div class="menu-category-card">
              <h3><i class="fas fa-fish"></i> 一品料理</h3>
              <ul>
                <li>
                  <span class="name">帆立刺</span><span class="dots"></span
                  ><span class="price">1,500円</span>
                </li>
                <li>
                  <span class="name">まぐろ刺</span><span class="dots"></span
                  ><span class="price">1,200円</span>
                </li>
                <li>
                  <span class="name">3点盛り合わせ</span
                  ><span class="dots"></span><span class="price">1,500円</span>
                </li>
                <li>
                  <span class="name">5点盛り合わせ</span
                  ><span class="dots"></span><span class="price">3,000円</span>
                </li>
                <li>
                  <span class="name">鶏唐揚げ</span><span class="dots"></span
                  ><span class="price">970円</span>
                </li>
                <li>
                  <span class="name">帆立醤油焼き</span
                  ><span class="dots"></span><span class="price">800円</span>
                </li>
                <li>
                  <span class="name">天ぷら盛合わせ</span
                  ><span class="dots"></span><span class="price">2,000円</span>
                </li>
                <li>
                  <span class="name"
                    >（季節により）鮑刺・水貝・いちご煮・生ウニ・天然ほや</span
                  ><span class="dots"></span><span class="price">時価</span>
                </li>
              </ul>
            </div>

            <!-- Drinks -->
            <div class="menu-category-card">
              <h3><i class="fas fa-glass-water"></i> ソフトドリンク</h3>
              <ul>
                <li>
                  <span class="name">ブレンドコーヒー</span
                  ><span class="dots"></span><span class="price">400円</span>
                </li>
                <li>
                  <span class="name">ウインナーコーヒー</span
                  ><span class="dots"></span><span class="price">500円</span>
                </li>
                <li>
                  <span class="name">アイスコーヒー</span
                  ><span class="dots"></span><span class="price">450円</span>
                </li>
                <li>
                  <span class="name">紅茶（レモン付）</span
                  ><span class="dots"></span><span class="price">400円</span>
                </li>
                <li>
                  <span class="name">ミルクティー</span
                  ><span class="dots"></span><span class="price">450円</span>
                </li>
                <li>
                  <span class="name">ココア</span><span class="dots"></span
                  ><span class="price">500円</span>
                </li>
                <li>
                  <span class="name">昆布茶（ようかん付）</span
                  ><span class="dots"></span><span class="price">500円</span>
                </li>
                <li>
                  <span class="name"
                    >ジュース（オレンジ・カルピス・コーラ）</span
                  ><span class="dots"></span><span class="price">330円</span>
                </li>
                <li>
                  <span class="name">ウーロン茶</span><span class="dots"></span
                  ><span class="price">250円</span>
                </li>
                <li>
                  <span class="name">メロンソーダ水</span
                  ><span class="dots"></span><span class="price">400円</span>
                </li>
                <li>
                  <span class="name">レモンスカッシュ</span
                  ><span class="dots"></span><span class="price">400円</span>
                </li>
                <li>
                  <span class="name">クリームソーダ</span
                  ><span class="dots"></span><span class="price">450円</span>
                </li>
                <li>
                  <span class="name">レモネード</span><span class="dots"></span
                  ><span class="price">450円</span>
                </li>
                <li>
                  <span class="name">パフェ（チョコ・フルーツ）</span
                  ><span class="dots"></span><span class="price">550円</span>
                </li>
                <li>
                  <span class="name">アイスクリーム</span
                  ><span class="dots"></span><span class="price">400円</span>
                </li>
              </ul>
            </div>

            <!-- Alcohol -->
            <div class="menu-category-card">
              <h3><i class="fas fa-beer-mug-empty"></i> アルコール</h3>
              <ul>
                <li>
                  <span class="name">ビール</span><span class="dots"></span
                  ><span class="price"></span>
                </li>
                <li>
                  <span class="name">　生ビール（大）</span
                  ><span class="dots"></span><span class="price">950円</span>
                </li>
                <li>
                  <span class="name">　生ビール（中）</span
                  ><span class="dots"></span><span class="price">650円</span>
                </li>
                <li>
                  <span class="name">　グラスビール</span
                  ><span class="dots"></span><span class="price">450円</span>
                </li>
                <li>
                  <span class="name">　ビンビール</span
                  ><span class="dots"></span><span class="price">700円</span>
                </li>
                <li>
                  <span class="name">　ノンアルコール</span
                  ><span class="dots"></span><span class="price">450円</span>
                </li>
                <li>
                  <span class="name">焼酎</span><span class="dots"></span
                  ><span class="price"></span>
                </li>
                <li>
                  <span class="name">　鏡月 ボトル</span
                  ><span class="dots"></span><span class="price">1,700円</span>
                </li>
                <li>
                  <span class="name">　黒霧島 ボトル</span
                  ><span class="dots"></span><span class="price">1,800円</span>
                </li>
                <li>
                  <span class="name">　水割り</span><span class="dots"></span
                  ><span class="price">400円</span>
                </li>
                <li>
                  <span class="name">ウイスキー</span><span class="dots"></span
                  ><span class="price"></span>
                </li>
                <li>
                  <span class="name">　水割り</span><span class="dots"></span
                  ><span class="price">550円</span>
                </li>
                <li>
                  <span class="name">日本酒</span><span class="dots"></span
                  ><span class="price"></span>
                </li>
                <li>
                  <span class="name">　熱燗 一合</span><span class="dots"></span
                  ><span class="price">450円</span>
                </li>
              </ul>
            </div>

            <!-- Takeout -->
            <div class="menu-category-card">
              <h3><i class="fas fa-bag-shopping"></i> テイクアウト</h3>
              <ul>
                <li>
                  <span class="name">お弁当（各種）</span
                  ><span class="dots"></span><span class="price">600円</span>
                </li>
                <li>
                  <span class="name">・日替（おまかせ）</span
                  ><span class="dots"></span><span class="price"></span>
                </li>
                <li>
                  <span class="name">・やわらかトンカツ</span
                  ><span class="dots"></span><span class="price"></span>
                </li>
                <li>
                  <span class="name">・トマトソースハンバーグ</span
                  ><span class="dots"></span><span class="price"></span>
                </li>
                <li>
                  <span class="name">・とり唐あけ</span
                  ><span class="dots"></span><span class="price"></span>
                </li>
                <li>
                  <span class="name" style="font-size: 0.8rem; color: #aaa"
                    >※配達は5ケ以上より承ります</span
                  >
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
            表示は税込価格です
          </p>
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
              <span class="info-value">0194-65-2971</span>
            </div>
            <div class="info-item">
              <span class="info-label">テイクアウト</span>
              <span class="info-value"
                >お弁当（各種600円）日替・カツ・ハンバーグ・唐揚げ</span
              >
            </div>
            <div class="info-item">
              <span class="info-label">その他</span>
              <span class="info-value"
                >宴会料理・オードブル・お膳・折詰め・お祝い・法事料理など承ります</span
              >
            </div>
          </div>
        </section>

        <!-- Map Placeholder -->
        <section id="access" class="shop-section">
          <h2><i class="fas fa-map-marker-alt"></i> アクセス</h2>
          <div class="map-container">
            <iframe
              src="https://www.google.com/maps?q=喜利屋+洋野町&output=embed"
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

const { data: shopData } = useLazyFetch("/api/shop-status/kiriya");
</script>

<style scoped>
/* Same styles as Nakano Shokudo/Kamefuku for consistency */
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
  flex-shrink: 1;
  max-width: 70%; /* Prevent it from pushing price off completely */
  line-height: 1.4;
}

.menu-list-item .dots {
  flex-grow: 1;
  border-bottom: 2px dotted rgba(255, 255, 255, 0.3);
  margin: 0 8px;
  opacity: 0.5;
  height: 0;
  min-width: 20px; /* Ensure dots are always visible */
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
  flex-shrink: 1;
  line-height: 1.4;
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
