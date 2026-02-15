<template>
  <div class="attraction-page seafood-page">
    <div class="hero">
      <img
        src="/images/1003827_1_l.jpg"
        alt="洋野町の海産物"
        class="hero-img"
      />
      <div class="hero-overlay">
        <h1>北三陸の恵み</h1>
        <p class="tagline">世界に誇る「洋野うに牧場」の味</p>
      </div>
    </div>

    <!-- Intro / Kita-Sanriku Uni (Main Focus) -->
    <section id="uni" class="attraction-section">
      <div class="container">
        <h2 class="section-title">
          <i class="fas fa-certificate"></i> 北三陸の極上ウニ
        </h2>
        <div class="about-layout">
          <div class="about-text">
            <p>
              岩手県洋野町のウニは、「北三陸」ブランドとして全国にその名を轟かせています。
              親潮と黒潮が交わる豊かな海で育ったウニは、身が大きく、鮮やかなオレンジ色が特徴。
              口に入れた瞬間に広がる濃厚な甘みと、磯の香りは格別です。
            </p>
            <p>
              高級寿司店や一流レストランでも指名買いされるほどの品質を誇り、
              生で食べるのはもちろん、焼きウニやいちご煮など、様々な料理で楽しまれています。
              まさに「海の宝石」と呼ぶにふさわしい逸品です。
            </p>
          </div>
          <div class="about-image">
            <img
              src="/images/b5f04e6a-52ec-421c-be8e-af40d227e724.jpg"
              alt="北三陸の新鮮なウニ"
            />
            <div class="image-caption">獲れたて新鮮な北三陸ウニ</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Uni Farm (Subsection) -->
    <section id="uni-farm" class="attraction-section bg-darker">
      <div class="container">
        <h2 class="section-title">
          <i class="fas fa-water"></i> 美味しさの秘密「洋野うに牧場」
        </h2>
        <div class="about-layout reverse">
          <div class="about-text">
            <p>
              この美味しさを支えているのが、世界でも珍しい「ウニの増殖溝（うに牧場）」です。
              約18kmにわたる海岸線の岩盤に溝を掘り、昆布が生い茂る環境を人工的に作り出しています。
            </p>
            <p>
              ここで稚ウニから4年間、たっぷりの天然昆布を食べて育った「4年うに」は、
              身入りが良く、濃厚で甘みが強いのが特徴です。
              7月の解禁シーズンには、多くの美食家がこの味を求めて洋野町を訪れます。
            </p>
          </div>
          <div class="about-image">
            <img src="/images/d4635-95-517467-1.jpg" alt="洋野うに牧場" />
            <div class="image-caption">干潮時のうに牧場の様子</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Seafood -->
    <section id="products" class="attraction-section">
      <div class="container">
        <h2 class="section-title"><i class="fas fa-fish"></i> 旬の海産物</h2>
        <div class="spots-zigzag">
          <!-- Hoya -->
          <div class="spot-row">
            <div class="spot-image-wrapper double layered">
              <div class="main-img-container">
                <img src="/images/ダウンロード (2).jpg" alt="天然ホヤ" />
              </div>
              <div class="sub-img-container">
                <img src="/images/20230119121248.jpg" alt="ほやラーメン" />
              </div>
            </div>
            <div class="spot-content">
              <h3>天然ホヤ</h3>
              <p>
                「海のパイナップル」とも呼ばれるホヤ。
                洋野町の天然ホヤは、肉厚で甘みがあり、独特の風味がクセになります。
                刺身はもちろん、蒸しホヤや塩辛も絶品です。
              </p>
              <p class="sub-item-text">
                <span class="highlight">ほやラーメン</span><br />
                洋野町の名物「ほやラーメン」も要チェック。
                磯の香りが凝縮されたスープと、プリプリのホヤの食感が楽しめる一杯は、
                リピーターも多い人気メニューです。
              </p>
            </div>
          </div>
          <!-- Abalone -->
          <div class="spot-row reverse">
            <div class="spot-image-wrapper double layered reverse-layered">
              <div class="main-img-container">
                <img
                  src="/images/2006010101117_docs_2012111900115_files_awabi.jpg"
                  alt="アワビ"
                />
              </div>
              <div class="sub-img-container">
                <img src="/images/103_1_l.jpg" alt="いちご煮" />
              </div>
            </div>
            <div class="spot-content">
              <h3>アワビ</h3>
              <p>
                荒波に揉まれて育ったアワビは、身が引き締まっていて歯ごたえ抜群。
                噛むほどに磯の香りと旨味が口いっぱいに広がります。
              </p>
              <p class="sub-item-text">
                <span class="highlight">いちご煮</span><br />
                ウニとアワビを贅沢に使った郷土料理「いちご煮」も有名です。
                お吸い物として、または炊き込みご飯「いちご煮ご飯」としても親しまれています。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Where to Eat (Link to Shops) -->
    <section id="eat" class="attraction-section bg-darker">
      <div class="container text-center">
        <h2 class="section-title text-center">どこで食べられる？</h2>
        <p class="mb-4">洋野町の新鮮な魚介類を楽しめるお店はこちら</p>
        <NuxtLink to="/#shops" class="btn-primary">
          <i class="fas fa-utensils"></i> お店を探す
        </NuxtLink>
      </div>
    </section>

    <!-- Back to Top -->
    <div class="section-footer bg-darker">
      <div class="container text-center">
        <NuxtLink to="/" class="btn-back"
          ><i class="fas fa-arrow-left"></i> トップページへ戻る</NuxtLink
        >
      </div>
    </div>
  </div>
</template>

<script setup>
// No specific logic needed yet
</script>

<style scoped>
.seafood-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #1f1d2b 0%, #252336 100%);
}

.hero {
  /* No specific background needed here, inherits/layers well */
}

.attraction-section {
  /* No specific background needed here */
}

/* Reuse styles similar to Starry Sky page for consistency */
/* Hero Section matching Ohno Woodcraft */
.hero {
  position: relative;
  height: 80vh;
  overflow: hidden;
}

.hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.6);
}

.hero-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 60px 40px;
  background: linear-gradient(transparent, rgba(31, 29, 43, 0.95));
}

.hero-overlay h1 {
  font-family: "Zen Old Mincho", serif;
  font-size: 3rem;
  color: #fff;
  margin-bottom: 8px;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
}

.tagline {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.7);
  letter-spacing: 0.1em;
}

/* Removed old specific hero styles */

/* Sections */
.attraction-section {
  padding: 80px 0;
}

/* Specific adjustment for products section to accommodate hanging images */
#products {
  padding-bottom: 240px;
}

.bg-darker {
  background-color: rgba(0, 0, 0, 0.2);
}

.section-title {
  font-family: "Zen Old Mincho", serif;
  font-size: 1.6rem;
  margin-bottom: 40px;
  color: #fff;
  padding-bottom: 10px;
  border-bottom: 2px solid rgba(52, 152, 219, 0.3);
  display: inline-block;
  width: 100%;
  text-align: left;
}

.section-title.text-center {
  text-align: center !important;
}

.section-title i {
  color: #3498db; /* Sea color */
  margin-right: 12px;
}

/* About Layout */
.about-layout {
  display: flex;
  gap: 60px;
  align-items: center;
}

.about-text {
  flex: 1;
  color: #e0e0e0;
  line-height: 1.8;
}

.about-text p {
  margin-bottom: 24px;
}

.highlight-box {
  background: rgba(45, 156, 219, 0.1);
  border: 1px solid rgba(45, 156, 219, 0.3);
  padding: 24px;
  border-radius: 8px;
  margin-top: 30px;
}

.highlight-box h3 {
  font-size: 1.2rem;
  color: #81d4fa;
  margin-bottom: 10px;
}

.about-image {
  flex: 1;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}

.about-image img {
  width: 100%;
  height: auto;
  display: block;
}

.image-caption {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  background: rgba(0, 0, 0, 0.6);
  color: #fff;
  padding: 8px 16px;
  font-size: 0.8rem;
  text-align: right;
}

/* Zig-Zag Spots Layout (Replaces Products Grid) */
.spots-zigzag {
  display: flex;
  flex-direction: column;
  gap: 150px; /* Increased gap to separate sections */
}

.spot-row {
  display: flex;
  align-items: center;
  gap: 60px;
}

.spot-row.reverse {
  flex-direction: row-reverse;
}

.spot-image-wrapper {
  flex: 1;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.6);
  height: 300px; /* Adjusted height */
}

.spot-image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.spot-image-wrapper:not(.layered):hover img {
  transform: scale(1.05);
}

/* Double Image Layout for Hoya (Layered) */
.spot-image-wrapper.double.layered {
  position: relative;
  overflow: visible; /* Allow sub image to stick out */
  box-shadow: none; /* Remove wrapper shadow to avoid ghost outline */
  background: transparent;
}

.spot-image-wrapper.double.layered .main-img-container {
  width: 85%;
  height: 90%;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
  z-index: 1;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}

.spot-image-wrapper.double.layered .sub-img-container {
  position: absolute;
  bottom: -160px; /* Moved further down to avoid overlap */
  right: -20px;
  width: 60%;
  height: 60%;
  border-radius: 12px;
  overflow: hidden;
  z-index: 2;
  transition: transform 0.3s ease;
}

/* Target specific containers for hover effects in layered layout */
.spot-image-wrapper.double.layered .main-img-container:hover img {
  transform: scale(1.05);
}

.spot-image-wrapper.double.layered .sub-img-container:hover {
  transform: translateY(5px) scale(1.05); /* Detailed visual guide effect */
}

.spot-image-wrapper.double.layered img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Specific adjustments for layered image in reverse row */
.spot-image-wrapper.double.layered.reverse-layered .sub-img-container {
  right: auto; /* Reset right positioning */
  left: -20px; /* Position to the left */
}

.spot-content {
  flex: 1;
  padding: 40px;
}

.spot-content h3 {
  font-size: 1.5rem;
  margin-bottom: 20px;
  color: #fff;
  font-family: "Zen Old Mincho", serif;
  border-bottom: 1px solid rgba(52, 152, 219, 0.3);
  padding-bottom: 15px;
}

.spot-content p {
  font-size: 1rem;
  color: #ccc;
  line-height: 1.8;
}

/* Sub-item text (Ramen, Ichigoni) */
.sub-item-text {
  margin-top: 40px; /* Separation from main text */
}

.sub-item-text .highlight {
  color: #f39c12;
  font-weight: 700;
  font-size: 1.1rem;
}

/* CTA Button */
.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background-color: #e67e22; /* Food accent color */
  color: #fff;
  padding: 12px 30px;
  border-radius: 30px;
  font-weight: 700;
  border: none;
  transition:
    transform 0.3s,
    background-color 0.3s;
}

.btn-primary:hover {
  background-color: #d35400;
  transform: translateY(-3px);
}

.mb-4 {
  margin-bottom: 1.5rem;
  color: #ccc;
}

/* Back Link */
.section-footer {
  padding: 40px 0;
  /* Ensure seamless connection if previous section is also bg-darker */
  margin-top: 0;
}

.btn-back {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 30px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 30px;
  color: #fff;
  transition: all 0.3s;
  background: rgba(255, 255, 255, 0.05); /* Reverted to lighter transparent */
}

.btn-back:hover {
  background: #fff;
  color: #0d1b2a;
}

/* Responsive */
@media (max-width: 768px) {
  .hero-overlay h1 {
    font-size: 2.2rem;
  }

  .about-layout,
  .about-layout.reverse {
    flex-direction: column;
  }

  .spot-row,
  .spot-row.reverse {
    flex-direction: column;
    gap: 30px;
  }
}
</style>

<style scoped>
/* Added reverse layout for variety */
.about-layout.reverse {
  flex-direction: row-reverse;
}

@media (max-width: 768px) {
  .about-layout.reverse {
    flex-direction: column;
  }
}
</style>
