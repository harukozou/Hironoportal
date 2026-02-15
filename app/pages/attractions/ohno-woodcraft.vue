<script setup>
useHead({
  title: "大野木工 - 洋野町観光ポータル",
  meta: [
    {
      name: "description",
      content: "岩手県洋野町の伝統工芸「大野木工」の紹介ページです。",
    },
  ],
});
</script>

<template>
  <div class="woodcraft-page">
    <div class="woodcraft-hero">
      <img
        src="/images/ohno-woodcraft-real.jpg"
        alt="大野木工"
        class="woodcraft-hero-img"
      />
      <div class="woodcraft-hero-overlay">
        <h1>大野木工</h1>
        <p class="woodcraft-tagline">洋野町が誇る伝統の手仕事</p>
      </div>
    </div>

    <main class="woodcraft-main">
      <div class="woodcraft-container">
        <!-- About with image -->
        <section id="about" class="woodcraft-section">
          <div class="about-layout">
            <div class="about-text">
              <h2><i class="fas fa-tree"></i> 大野木工とは</h2>
              <p>
                洋野町の大野地区で生産される木工品「大野木工」。
                地元の広葉樹をこの地で乾燥させ、熟練の職人が一つひとつろくろで挽き上げます。
                最大の特徴は、丁寧な「漆塗り」による耐久性と安全性。
                学校給食の食器としても採用されており、子どもたちが落としても割れにくく、
                長く使い続けることで味わいが増す「一生モノ」の器です。
                手になじむ温かさと、美しい木目が日々の食卓を豊かに彩ります。
              </p>
            </div>
            <div class="about-image">
              <img src="/images/woodcraft-real.jpg" alt="大野木工の器" />
            </div>
          </div>
        </section>

        <!-- Products -->

        <!-- Process (Zigzag Layout) -->
        <section id="craft" class="woodcraft-section">
          <h2><i class="fas fa-hands"></i> 製作工程</h2>
          <div class="process-list">
            <div class="process-item item-type-1">
              <div class="process-text">
                <div class="process-step-num">01</div>
                <h3>木取り（きどり）</h3>
                <p>
                  原木から器の材料となる「荒型」を切り出します。
                  木の性質や木目を見極め、無駄なく美しい器になるよう慎重に切り出します。
                  この工程で器の運命が決まると言っても過言ではありません。
                </p>
              </div>
              <div class="process-visuals">
                <div class="img-box main-img">
                  <img
                    src="/images/ohno_process_1_cutting_1771030289772.png"
                    alt="木取り"
                  />
                </div>
              </div>
            </div>

            <div class="process-connector">
              <div class="line"></div>
              <i class="fas fa-chevron-down arrow"></i>
            </div>

            <div class="process-item reverse item-type-2">
              <div class="process-text">
                <div class="process-step-num">02</div>
                <h3>荒挽き（あらびき）</h3>
                <p>
                  切り出した木材をろくろに取り付け、大まかな形に削り出します。
                  乾燥による収縮を見越して、仕上がりよりも一回り大きく削るのがポイントです。
                  職人の熟練の技が光ります。
                </p>
              </div>
              <div class="process-visuals double-img">
                <div class="img-box main-img">
                  <img
                    src="/images/ohno_process_2_turning_1771030305209.png"
                    alt="荒挽き"
                  />
                </div>
                <!-- Updated format -->
                <div class="img-box sub-img">
                  <img
                    src="/images/ohno_process_2_turning_detail_1771030318715.png"
                    alt="道具と削り屑"
                  />
                </div>
              </div>
            </div>

            <div class="process-connector">
              <div class="line"></div>
              <i class="fas fa-chevron-down arrow"></i>
            </div>

            <div class="process-item item-type-1">
              <div class="process-text">
                <div class="process-step-num">03</div>
                <h3>乾燥（かんそう）</h3>
                <p>
                  荒挽きした器を数ヶ月〜半年ほどかけてじっくりと自然乾燥させます。
                  急激に乾燥させると割れてしまうため、湿度や温度を管理しながら
                  木の水分を抜いていきます。この工程が耐久性を生み出します。
                </p>
              </div>
              <div class="process-visuals">
                <div class="img-box main-img landscape">
                  <img
                    src="/images/ohno_process_3_drying_1771030335652.png"
                    alt="乾燥"
                  />
                </div>
              </div>
            </div>

            <div class="process-connector">
              <div class="line"></div>
              <i class="fas fa-chevron-down arrow"></i>
            </div>

            <div class="process-item reverse item-type-2">
              <div class="process-text">
                <div class="process-step-num">04</div>
                <h3>仕上げ・塗装</h3>
                <p>
                  乾燥した器を再びろくろで削り、最終的な形に仕上げます。
                  その後、丁寧に漆を塗り重ねていきます。
                  「拭き漆」という技法で、木目の美しさを引き出しながら、
                  水や熱に強い丈夫な器へと完成させます。
                </p>
              </div>
              <div class="process-visuals double-img staggered">
                <div class="img-box main-img">
                  <img
                    src="/images/ohno_process_4_lacquer_1771030349737.png"
                    alt="漆塗り"
                  />
                </div>
                <div class="img-box sub-img">
                  <img
                    src="/images/ohno_process_4_lacquer_detail_1771030366746.png"
                    alt="完成品"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Products -->
        <section id="products" class="woodcraft-section">
          <h2><i class="fas fa-shapes"></i> 主な製品</h2>
          <div class="products-grid">
            <div class="product-card">
              <div class="product-img-wrapper">
                <img src="/images/images (2).jpg" alt="お椀" />
              </div>
              <h3>お椀</h3>
              <p>手のひらに馴染む定番の器</p>
            </div>
            <div class="product-card">
              <div class="product-img-wrapper">
                <img src="/images/images (1).jpg" alt="皿・プレート" />
              </div>
              <h3>皿・プレート</h3>
              <p>食卓をナチュラルに彩る</p>
            </div>
            <div class="product-card">
              <div class="product-img-wrapper">
                <img src="/images/images (3).jpg" alt="カップ" />
              </div>
              <h3>カップ</h3>
              <p>木のぬくもりを感じる一品</p>
            </div>
            <div class="product-card">
              <div class="product-img-wrapper">
                <img src="/images/152994426_o1.webp" alt="保育食器" />
              </div>
              <h3>保育食器</h3>
              <p>学校給食にも採用される<br />安全性</p>
            </div>
          </div>
        </section>
      </div>
      <!-- Back Link -->
      <div class="back-link container">
        <NuxtLink to="/" class="btn-back">
          <i class="fas fa-arrow-left"></i> トップページへ戻る
        </NuxtLink>
      </div>
    </main>
  </div>
</template>

<style scoped>
.woodcraft-page {
  min-height: 100vh;
}

.woodcraft-hero,
.woodcraft-main {
  background: linear-gradient(135deg, #1f1d2b 0%, #252336 100%);
}

.woodcraft-hero {
  position: relative;
  height: 80vh;
  overflow: hidden;
}

.woodcraft-hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.6);
}

.woodcraft-hero-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 60px 40px;
  background: linear-gradient(transparent, rgba(31, 29, 43, 0.95));
}

.woodcraft-hero-overlay h1 {
  font-family: "Zen Old Mincho", serif;
  font-size: 3rem;
  color: #fff;
  margin-bottom: 8px;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
}

.woodcraft-tagline {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.7);
  letter-spacing: 0.1em;
}

.woodcraft-main {
  padding: 60px 20px 80px;
}

.woodcraft-container {
  max-width: 900px;
  margin: 0 auto;
}

.woodcraft-section {
  margin-bottom: 56px;
}

.woodcraft-section h2 {
  font-size: 1.4rem;
  color: #fff;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid rgba(139, 90, 43, 0.5);
  font-family: "Zen Old Mincho", serif;
}

.woodcraft-section h2 i {
  color: #c4956a;
  margin-right: 10px;
}

.woodcraft-section p {
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.8;
}

/* About Layout */
#about {
  padding-top: 40px;
  padding-bottom: 40px;
}

.about-layout {
  display: flex;
  gap: 40px;
  align-items: center;
}

.about-text {
  flex: 1;
}

.about-text h2 {
  margin-bottom: 16px;
}

.about-image {
  flex: 1;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

.about-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s;
}

.about-image:hover img {
  transform: scale(1.05);
}

/* Timeline */
.history-timeline {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  position: relative;
  padding-top: 24px;
}

.history-timeline::before {
  content: "";
  position: absolute;
  top: 30px;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(to right, #c4956a, rgba(196, 149, 106, 0.2));
}

.timeline-item {
  flex: 1;
  text-align: center;
  position: relative;
}

.timeline-marker {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #c4956a;
  border: 3px solid #1f1d2b;
  margin: 0 auto 12px;
}

.timeline-content h3 {
  font-size: 1rem;
  color: #c4956a;
  margin-bottom: 4px;
}

.timeline-content p {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.85rem;
}

/* Products */
.products-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
/* Product Cards with Images */
.product-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(196, 149, 106, 0.2);
  border-radius: 16px;
  overflow: hidden;
  transition:
    transform 0.3s,
    background 0.3s;
  text-align: center;
  padding-bottom: 20px;
}

.product-card:hover {
  transform: translateY(-5px);
  background: rgba(255, 255, 255, 0.08);
}

.product-img-wrapper {
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  margin-bottom: 16px;
}

.product-img-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s;
}

.product-card:hover .product-img-wrapper img {
  transform: scale(1.1);
}

.product-card h3 {
  font-family: "Zen Old Mincho", serif;
  color: #fff;
  font-size: 1.2rem;
  margin-bottom: 8px;
}

.product-card p {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.9rem;
  line-height: 1.4;
  margin: 0 10px;
}

.product-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(196, 149, 106, 0.2);
  border-radius: 16px;
  padding: 24px 16px;
  text-align: center;
  transition:
    transform 0.3s,
    background 0.3s;
}

.product-card:hover {
  transform: translateY(-4px);
  background: rgba(255, 255, 255, 0.08);
}

.product-icon {
  font-size: 1.8rem;
  color: #c4956a;
  margin-bottom: 12px;
}

.product-card h3 {
  color: #fff;
  font-size: 1rem;
  margin-bottom: 6px;
}

.product-card p {
  color: rgba(255, 255, 255, 0.5);
  font-size: 0.8rem;
  line-height: 1.5;
}

/* Zigzag Process Layout */
.process-list {
  display: flex;
  flex-direction: column;
  gap: 0; /* Handled by padding/margin of items */
  position: relative;
  padding: 40px 0;
}

/* Vertical Line connecting items */
.process-list::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 1px;
  background: linear-gradient(
    to bottom,
    transparent,
    rgba(196, 149, 106, 0.3) 10%,
    rgba(196, 149, 106, 0.3) 90%,
    transparent
  );
  transform: translateX(-50%);
  z-index: 0;
}

.process-item {
  display: flex;
  align-items: center;
  gap: 60px;
  position: relative;
  margin-bottom: 60px;
  z-index: 1;
}

.process-item.reverse {
  flex-direction: row-reverse;
}

.process-text {
  flex: 1;
  position: relative;
  padding: 20px;
  background: rgba(31, 29, 43, 0.8); /* backdrop for text */
  border-radius: 16px;
  border: 1px solid rgba(196, 149, 106, 0.1);
}

.process-step-num {
  font-family: "Zen Old Mincho", serif;
  font-size: 5rem;
  color: rgba(196, 149, 106, 0.15);
  position: absolute;
  top: -40px;
  left: -20px;
  font-weight: bold;
  z-index: -1;
  line-height: 1;
}

.process-text h3 {
  font-family: "Zen Old Mincho", serif;
  font-size: 1.6rem;
  color: #c4956a;
  margin-bottom: 16px;
  position: relative;
}

.process-visuals {
  flex: 1.2;
  position: relative;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.img-box {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
  transition: transform 0.4s ease;
  position: relative;
}

.img-box:hover {
  transform: scale(1.03);
  z-index: 10;
}

.img-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* Single Image */
.process-visuals .main-img {
  width: 100%;
  height: 100%;
  border-radius: 4px 24px 4px 24px; /* Asymmetric radius */
}

/* Double Image Layout */
.process-visuals.double-img .main-img {
  width: 75%;
  height: 80%;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
}

.process-visuals.double-img .sub-img {
  width: 55%;
  height: 60%;
  position: absolute;
  bottom: 0;
  right: 0;
  border: 4px solid #252336; /* Border matching bg to separate */
  z-index: 2;
  border-radius: 12px;
}

/* Staggered variation */
.process-visuals.double-img.staggered .main-img {
  width: 70%;
  height: 85%;
  top: 10%;
  right: 5%;
  left: auto;
}

.process-visuals.double-img.staggered .sub-img {
  width: 50%;
  height: 55%;
  bottom: 10%;
  left: 0;
  right: auto;
}

/* Connector between steps */
.process-connector {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100px;
  position: relative;
  z-index: 1;
  margin-bottom: 60px;
}

.process-connector .line {
  height: 100%;
  width: 1px;
  background: rgba(196, 149, 106, 0.4);
  position: absolute;
}

.process-connector .arrow {
  color: #c4956a;
  background: #1f1d2b;
  padding: 8px;
  border: 1px solid rgba(196, 149, 106, 0.4);
  border-radius: 50%;
  font-size: 1.2rem;
  z-index: 2;
  animation: pulseArrow 2s infinite;
}

@keyframes pulseArrow {
  0% {
    box-shadow: 0 0 0 0 rgba(196, 149, 106, 0.4);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(196, 149, 106, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(196, 149, 106, 0);
  }
}

@media (max-width: 768px) {
  .process-list::before {
    left: 20px;
  }

  .process-item,
  .process-item.reverse {
    flex-direction: column;
    gap: 30px;
    padding-left: 40px; /* Space for line */
    align-items: flex-start;
  }

  .process-step-num {
    left: -60px;
    top: -20px;
    font-size: 3.5rem;
  }

  .process-visuals {
    width: 100%;
    height: 250px;
    margin-top: 10px;
  }
}

/* Back Link */
.back-link {
  margin-top: 60px;
  text-align: center;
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
  background: rgba(255, 255, 255, 0.05);
}

.btn-back:hover {
  background: #fff;
  color: #111111; /* Match new black body background */
}
</style>
