<template>
  <section class="hero">
    <div class="hero-bg">
      <!-- Sea Image (Top/Left) -->
      <div class="hero-split sea-side">
        <img src="/images/image-217 copy.jpeg" alt="洋野町の海岸風景" />
      </div>
      <!-- Starry Sky Image (Bottom/Right) -->
      <div class="hero-split star-side">
        <img
          src="/images/926883c28ecdd-ac26-4bbd-902f-c3bab98d2007_l.jpg"
          alt="洋野町の星空"
        />
      </div>
    </div>

    <div class="hero-content fade-in-delayed">
      <div class="hero-zabuton">
        <h1>
          <span class="text-blue">
            <ruby>洋<rt>ひろ</rt></ruby
            >い<ruby>海<rt>うみ</rt></ruby> </span
          >と<span class="text-green">
            <ruby>星<rt>ほし</rt></ruby
            ><ruby>降<rt>ふ</rt></ruby
            >る<ruby>野<rt>の</rt></ruby> </span
          >の<ruby>町<rt>まち</rt></ruby
          ><br />
          <span class="text-white small">
            <ruby>洋野町<rt>ひろのちょう</rt></ruby>
          </span>
        </h1>
      </div>
    </div>
    <div class="scrolldown fade-in-delayed">
      <span>Scroll</span>
      <i class="fas fa-chevron-down scroll-arrow"></i>
    </div>
  </section>
</template>

<style scoped>
.hero {
  height: 100vh;
  position: relative;
  overflow: hidden;
  background-color: #1f1d2b; /* Fallback */
}

.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.hero-split {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.hero-split img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Sea Side: Top-Left to Bottom-Right Diagonal (Upper Half) */
.sea-side {
  clip-path: polygon(0 0, 100% 0, 0 100%);
  z-index: 1;
  opacity: 0;
  transform: translateY(-100%);
  animation: slideInDown 1.5s cubic-bezier(0.22, 1, 0.36, 1) 0.1s forwards;
}

.sea-side img {
  object-position: left bottom;
  filter: brightness(0.8);
}

/* Star Side: Top-Left to Bottom-Right Diagonal (Lower Half) */
.star-side {
  clip-path: polygon(100% 0, 100% 100%, 0 100%);
  z-index: 1;
  opacity: 0;
  transform: translateY(100%);
  animation: slideInUp 1.5s cubic-bezier(0.22, 1, 0.36, 1) 0.1s forwards;
}

.star-side img {
  object-position: center top; /* Adjust focus */
  filter: brightness(0.8);
}

.hero-content {
  position: relative;
  z-index: 10;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.scrolldown {
  position: absolute;
  z-index: 10;
  bottom: 40px;
  right: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.scrolldown span {
  writing-mode: vertical-rl;
  font-size: 0.8rem;
  letter-spacing: 0.15em;
  color: rgba(255, 255, 255, 0.6);
}

.scroll-arrow {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.6);
  animation: bounceDown 1.5s ease-in-out infinite;
}

@keyframes bounceDown {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(8px);
  }
}

/* Animations */
@keyframes slideInDown {
  0% {
    transform: translateY(-100%);
    opacity: 0;
  }
  1% {
    opacity: 1;
  }
  100% {
    transform: translateY(0);
    opacity: 1;
  }
}

@keyframes slideInUp {
  0% {
    transform: translateY(100%);
    opacity: 0;
  }
  1% {
    opacity: 1;
  }
  100% {
    transform: translateY(0);
    opacity: 1;
  }
}

.fade-in-delayed {
  opacity: 0;
  animation: fadeIn 1s ease-out 1s forwards; /* 1s delay */
}

@keyframes fadeIn {
  to {
    opacity: 1;
  }
}

/* Text Styles from previous implementation (maintained via global styles or needs restyling if scoped is strict) */
/* Since we are in scoped, we might need to rely on global styles for .text-blue etc or re-declare if they are not global. 
   In nuxt.config.ts we imported assets/css/styles.css globally, so .text-blue should work.
   However, h1 font styles were in global CSS targeting .hero h1. 
   Scoped styles might override or be independent. 
   To be safe, let's keep the content clean and rely on global CSS for text, 
   but added positioning here. */

.hero-zabuton {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-radius: 16px;
  padding: 32px 48px;
}

.hero h1 {
  text-shadow: 0 0 20px rgba(59, 130, 246, 0.8);
}

rt {
  font-size: 0.35em;
  letter-spacing: 0.1em;
}
</style>
