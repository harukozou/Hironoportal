<template>
  <div class="attraction-page starry-sky-page">
    <div class="hero">
      <img
        src="/images/926883c28ecdd-ac26-4bbd-902f-c3bab98d2007_l.jpg"
        alt="洋野町の星空"
        class="hero-img"
      />
      <div class="hero-overlay">
        <h1>日本一の星空</h1>
        <p class="tagline">満天の星に包まれる感動体験</p>
      </div>
      <div class="scroll-indicator">
        <span>Scroll</span>
        <div class="line"></div>
      </div>
    </div>

    <!-- Starry Sky Index Widget -->
    <div class="index-widget-container">
      <StarrySkyIndex />
    </div>

    <!-- Z-Shaped Visual Guide -->
    <svg
      class="visual-guide-svg"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <path
        d="M 50 0 C 50 10, 20 20, 20 35 C 20 50, 80 60, 80 75 C 80 90, 50 90, 50 100"
        fill="none"
        class="guide-path"
      />
    </svg>

    <!-- Shooting Star Guide Line (Removed) -->

    <!-- Intro / About -->
    <section id="about" class="attraction-section">
      <div class="container">
        <h2 class="section-title">
          <i class="fas fa-star"></i> 洋野町の星空について
        </h2>
        <div class="about-layout">
          <div class="about-text glass-card">
            <p>
              洋野町は、光害が少なく空気が澄んでいるため、星空観察に最適な環境が整っています。
              かつて環境省が実施していた「全国星空継続観察」において、
              「夜空の明るさが星空観測に適している場所」として日本一に輝いた実績があります。
            </p>
            <p>
              肉眼で天の川が見えるほどの暗さと、視界を遮るものがない広大な空。
              都会では味わえない、圧倒的な星空体験がここにあります。
            </p>
            <div class="highlight-box">
              <h3><i class="fas fa-camera"></i> フォトジェニックな星空</h3>
              <p>
                写真愛好家にとっても絶好の撮影スポット。
                海と星、山と星など、様々なロケーションで星空撮影を楽しめます。
              </p>
            </div>
          </div>
          <div class="about-image">
            <img src="/images/maxresdefault.jpg" alt="満天の星空" />
            <div class="image-caption">おおのキャンパスからの星空</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Viewing Spots -->
    <section id="spots" class="attraction-section">
      <div class="container">
        <h2 class="section-title text-center">
          <i class="fas fa-map-marked-alt"></i> おすすめ観測スポット
        </h2>
        <div class="spots-zigzag">
          <!-- Spot 1: Observatory -->
          <div class="spot-row">
            <div class="spot-image-wrapper">
              <img src="/images/image-34.jpeg" alt="ひろのまきば天文台" />
            </div>
            <div class="spot-content glass-card">
              <h3>ひろのまきば天文台</h3>
              <p>
                「おおのキャンパス」内にある天文台。
                大きな反射望遠鏡で、より詳しく星空を観察できます。
                定期的に観望会も開催されており、専門家の解説を聞きながら
                宇宙の神秘に触れることができます。
              </p>
            </div>
          </div>

          <!-- Spot 2: Seaside Park -->
          <div class="spot-row reverse">
            <div class="spot-image-wrapper">
              <img src="/images/images (4).jpg" alt="種市海浜公園" />
            </div>
            <div class="spot-content glass-card">
              <h3>種市海浜公園</h3>
              <p>
                海辺から見上げる星空も格別です。
                波の音を聞きながら、水平線から昇る星々を眺めることができます。
                夏には天の川が海の上に架かる幻想的な光景に出会えることも。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Access -->
    <section id="access" class="attraction-section">
      <div class="container">
        <h2 class="section-title text-center">
          <i class="fas fa-map-marker-alt"></i> アクセス
        </h2>
        <div class="access-content glass-card">
          <div class="access-info">
            <h3>ひろのまきば天文台</h3>
            <p>日本一の星空を観測できる最高のロケーションです。</p>
            <div class="map-container">
              <iframe
                src="https://maps.google.com/maps?q=ひろのまきば天文台&t=&z=15&ie=UTF8&iwloc=&output=embed"
                class="map-iframe"
                allowfullscreen
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Back to Top -->
    <div class="back-link container">
      <NuxtLink to="/" class="btn-back"
        ><i class="fas fa-arrow-left"></i> トップページへ戻る</NuxtLink
      >
    </div>
  </div>
</template>

<script setup>
// No specific logic needed yet
</script>

<style scoped>
.starry-sky-page {
  min-height: 100vh;
  background-color: #050510; /* Deep Night Sky */
  position: relative;
  overflow-x: hidden;
}

/* CSS Star Field */
.starry-sky-page::before {
  content: "";
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image:
    radial-gradient(1px 1px at 10% 10%, #fff, transparent),
    radial-gradient(1px 1px at 20% 20%, #fff, transparent),
    radial-gradient(2px 2px at 30% 30%, #fff, transparent),
    radial-gradient(1px 1px at 40% 40%, #fff, transparent),
    radial-gradient(2px 2px at 50% 50%, #fff, transparent),
    radial-gradient(1px 1px at 60% 60%, #fff, transparent),
    radial-gradient(1px 1px at 70% 70%, #fff, transparent),
    radial-gradient(2px 2px at 80% 80%, #fff, transparent),
    radial-gradient(1px 1px at 90% 90%, #fff, transparent);
  background-size: 550px 550px;
  background-repeat: repeat;
  opacity: 0.6;
  z-index: 0;
  animation: twinkle 10s infinite alternate;
}

@keyframes twinkle {
  0% {
    opacity: 0.4;
  }
  100% {
    opacity: 0.7;
  }
}

.hero,
.attraction-section,
.back-link {
  position: relative; /* Ensure content is above overlay */
  z-index: 1;
}

/* Glassmorphism Card Style - Adjusted for Line Art Background */
.glass-card {
  background: rgba(20, 25, 40, 0.4); /* Darker, slightly blue-tinted glass */
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(100, 150, 255, 0.15); /* Subtle blue border */
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

/* Hero Section matching Ohno Woodcraft */
.hero {
  position: relative;
  height: 70vh;
  overflow: hidden;
  margin-bottom: 0;
  background: transparent; /* allow star background to show */
}

.hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.6);
  opacity: 0.8; /* Make it slightly transparent to blend with dark bg */
  mask-image: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 1) 50%,
    rgba(0, 0, 0, 0) 100%
  );
  -webkit-mask-image: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 1) 50%,
    rgba(0, 0, 0, 0) 100%
  );
}

.hero-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%); /* Center content */
  width: 100%;
  padding: 0 20px;
  background: transparent;
  text-align: center;
  bottom: auto;
  right: auto;
}

.hero-overlay h1 {
  font-family: "Zen Old Mincho", serif;
  font-size: 4rem;
  color: #fff;
  margin-bottom: 24px;
  text-shadow: 0 0 20px rgba(59, 130, 246, 0.8); /* Blue glow */
}

.tagline {
  font-size: 1.4rem;
  color: rgba(255, 255, 255, 0.9);
  letter-spacing: 0.2em;
  text-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
}

/* Removed old specific hero styles */

/* Sections */
.attraction-section {
  padding: 80px 0;
  background: transparent; /* Removed gradient background to show stars */
}

.bg-darker {
  background-color: rgba(0, 0, 0, 0.2);
}

.section-title {
  font-family: "Zen Old Mincho", serif;
  font-size: 2rem;
  margin-bottom: 60px;
  color: #fff;
  text-shadow: 0 0 10px rgba(59, 130, 246, 0.6);
  display: inline-block;
  width: 100%;
}

.section-title.text-center {
  text-align: center;
}

.section-title i {
  color: #f1c40f; /* Star color */
  margin-right: 12px;
  /* Stronger double-layered glow */
  filter: drop-shadow(0 0 12px rgba(241, 196, 15, 0.9))
    drop-shadow(0 0 20px rgba(241, 196, 15, 0.5));
}

/* About Layout */
.about-layout {
  display: flex;
  gap: 60px;
  align-items: flex-start;
}

.about-text {
  flex: 1;
  color: #e0e0e0;
  line-height: 1.8;
  padding: 40px; /* Padding for glass card */
}

.about-text p {
  margin-bottom: 24px;
  font-size: 1.05rem;
}

.highlight-box {
  background: rgba(59, 130, 246, 0.1); /* Blue tint */
  border: 1px solid rgba(59, 130, 246, 0.3);
  padding: 24px;
  border-radius: 8px;
  margin-top: 30px;
}

.highlight-box h3 {
  font-size: 1.2rem;
  color: #60a5fa; /* Lighter blue */
  margin-bottom: 10px;
}

.about-image {
  flex: 1;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
  box-shadow: 0 0 30px rgba(59, 130, 246, 0.2); /* Blue glow shadow */
  border: 1px solid rgba(255, 255, 255, 0.1);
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
  background: rgba(5, 5, 16, 0.8);
  color: #fff;
  padding: 10px 20px;
  font-size: 0.9rem;
  text-align: right;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

/* Viewing Spots */
.spots-zigzag {
  display: flex;
  flex-direction: column;
  gap: 100px; /* Increased gap */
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
  box-shadow: 0 0 30px rgba(59, 130, 246, 0.15);
  height: 350px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.spot-image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.spot-image-wrapper:hover img {
  transform: scale(1.05);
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
  border-bottom: 1px solid rgba(59, 130, 246, 0.3);
  padding-bottom: 15px;
}

.spot-content p {
  font-size: 1rem;
  color: #ccc;
  line-height: 1.8;
}

/* Access Section */
.access-content {
  max-width: 600px;
  margin: 0 auto;
  padding: 40px;
  text-align: center;
}

.access-info h3 {
  font-size: 1.8rem;
  color: #fff;
  margin-bottom: 15px;
  font-family: "Zen Old Mincho", serif;
}

.access-info p {
  color: #ccc;
  margin-bottom: 30px;
}

.map-container {
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #000;
}

.map-iframe {
  width: 100%;
  height: 100%;
  border: 0;
}

/* Back Link */
.back-link {
  margin: 80px 0;
  text-align: center;
}

.btn-back {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 36px;
  border: 1px solid rgba(59, 130, 246, 0.4);
  border-radius: 30px;
  color: #fff;
  transition: all 0.3s;
  background: rgba(5, 5, 16, 0.5);
  backdrop-filter: blur(5px);
  font-size: 1.1rem;
}

.btn-back:hover {
  background: rgba(59, 130, 246, 0.2);
  color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.4);
}

/* Responsive */
@media (max-width: 768px) {
  .hero-overlay h1 {
    font-size: 2.2rem;
  }

  .about-layout {
    flex-direction: column;
    gap: 40px;
  }

  .spot-row,
  .spot-row.reverse {
    flex-direction: column;
    gap: 30px;
  }

  .spot-image-wrapper {
    width: 100%;
    height: 250px;
  }
}

/* Visual Guide SVG */
.visual-guide-svg {
  position: absolute;
  top: 70vh; /* Start after hero */
  left: 0;
  width: 100%;
  height: 2000px; /* Approximate height of content */
  z-index: 0;
  pointer-events: none;
  opacity: 0.6;
  mask-image: linear-gradient(
    to bottom,
    transparent,
    black 20%,
    black 80%,
    transparent
  );
  -webkit-mask-image: linear-gradient(
    to bottom,
    transparent,
    black 20%,
    black 80%,
    transparent
  );
}

.guide-path {
  stroke: rgba(255, 255, 255, 0.8);
  stroke-width: 0.2;
  fill: none;
  /* Strong Static Glow */
  filter: drop-shadow(0 0 5px #fff) drop-shadow(0 0 10px #60a5fa)
    drop-shadow(0 0 20px #60a5fa);
}

@media (max-width: 768px) {
  .visual-guide-svg {
    height: 2500px; /* Longer on mobile */
  }
}

/* Scroll Indicator */
.scroll-indicator {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  z-index: 10;
  opacity: 0.8;
}

.scroll-indicator span {
  font-size: 0.8rem;
  letter-spacing: 0.2em;
  color: #fff;
  text-transform: uppercase;
}

.scroll-indicator .line {
  width: 1px;
  height: 60px;
  background: rgba(255, 255, 255, 0.3);
  position: relative;
  overflow: hidden;
}

.scroll-indicator .line::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 50%;
  background: #fff;
  animation: scrollLine 2s infinite;
}

@keyframes scrollLine {
  0% {
    top: -100%;
  }
  100% {
    top: 100%;
  }
}

/* Index Widget Container */
.index-widget-container {
  position: relative;
  z-index: 10;
  margin-top: -60px; /* Overlap with hero */
  margin-bottom: 60px;
  padding: 0 20px;
}

/* Shooting Star Path */
</style>
