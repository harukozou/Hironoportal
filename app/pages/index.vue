<template>
  <main class="index-page">
    <div class="wave-background">
      <svg
        class="waves"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        viewBox="0 24 150 28"
        preserveAspectRatio="none"
        shape-rendering="auto"
      >
        <defs>
          <path
            id="gentle-wave"
            d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
          />
          <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style="stop-color: rgba(0, 105, 148, 0.1)" />
            <stop offset="100%" style="stop-color: rgba(0, 48, 73, 0)" />
          </linearGradient>
        </defs>
        <g class="parallax">
          <use
            xlink:href="#gentle-wave"
            x="48"
            y="0"
            fill="rgba(88, 164, 176, 0.1)"
          />
          <use
            xlink:href="#gentle-wave"
            x="48"
            y="3"
            fill="rgba(88, 164, 176, 0.05)"
          />
          <use
            xlink:href="#gentle-wave"
            x="48"
            y="5"
            fill="rgba(25, 118, 210, 0.03)"
          />
          <use
            xlink:href="#gentle-wave"
            x="48"
            y="7"
            fill="url(#wave-gradient)"
          />
        </g>
      </svg>

      <!-- Flowing lines for visual guidance -->
      <svg
        class="flow-lines"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 3200"
        preserveAspectRatio="xMidYMin slice"
      >
        <!-- A main guiding current flowing through the page -->
        <path
          fill="none"
          class="flow-line line-main"
          d="M720,0 C 900,400 400,800 720,1200 C 1040,1600 200,2000 600,2400 C 1000,2800 500,3200 720,3200"
        />

        <!-- Subtle side currents -->
        <path
          fill="none"
          class="flow-line line-secondary"
          d="M200,0 C 400,300 100,600 300,900 C 500,1200 0,1500 200,1800"
        />
        <path
          fill="none"
          class="flow-line line-tertiary"
          d="M1240,0 C 1000,400 1400,800 1100,1200 C 800,1600 1300,2000 1000,2400"
        />
      </svg>
    </div>

    <div class="content-wrapper">
      <TheHero />

      <section class="quote-section">
        <div class="container">
          <h2 class="section-title text-center">
            洋野町には様々な魅力があります
          </h2>
        </div>
      </section>

      <AttractionsSection />
      <ShopsSection />
      <ContestSection />
    </div>
  </main>
</template>

<script setup>
import { onMounted } from "vue";

onMounted(() => {
  // Scroll Animation using Intersection Observer
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // Animate only once
      }
    });
  }, observerOptions);

  // Elements to animate
  // Wait for DOM to be populated
  setTimeout(() => {
    const animateElements = document.querySelectorAll(
      ".attraction-item, .section-title, .news-card, .contest-header",
    );

    animateElements.forEach((el) => {
      el.classList.add("fade-in");
      observer.observe(el);
    });
  }, 100);
});
</script>

<style scoped>
.index-page {
  position: relative;
  overflow-x: hidden;
  /* background-color: transparent; Use global dark bg */
}

.wave-background {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

.waves {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 25vh;
  min-height: 100px;
  max-height: 250px;
  opacity: 0.5;
}

/* Flowing lines for visual guidance across the page */
.flow-lines {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  opacity: 0.5;
}

.flow-line {
  stroke-width: 1.5;
  fill: none;
  stroke-dasharray: 2000;
  stroke-dashoffset: 2000;
  animation: drawLine 4s ease-out forwards;
}

/* Lighter strokes for dark background visibility */
.line-main {
  stroke: rgba(45, 156, 219, 0.15);
  stroke-width: 2;
  animation-duration: 5s;
} /* blue */

.line-secondary {
  stroke: rgba(39, 174, 96, 0.1);
  stroke-width: 1;
  animation-duration: 6s;
} /* green */

.line-tertiary {
  stroke: rgba(242, 153, 74, 0.1);
  stroke-width: 1;
  animation-duration: 7s;
} /* orange */

@keyframes drawLine {
  to {
    stroke-dashoffset: 0;
  }
}

/* Wave Parallax Animation */
.parallax > use {
  animation: move-forever 25s cubic-bezier(0.55, 0.5, 0.45, 0.5) infinite;
}
.parallax > use:nth-child(1) {
  animation-delay: -2s;
  animation-duration: 7s;
  fill: rgba(255, 255, 255, 0.05); /* Very subtle white */
}
.parallax > use:nth-child(2) {
  animation-delay: -3s;
  animation-duration: 10s;
  fill: rgba(45, 156, 219, 0.1); /* Accent blue */
}
.parallax > use:nth-child(3) {
  animation-delay: -4s;
  animation-duration: 13s;
  fill: rgba(47, 128, 237, 0.08); /* Dark blue accent */
}
/* For the gradient fill in defs, handled in template, but effectively invisible if fill overrides. 
   Let's rely on solid fills for simplicity in dark mode or check template defs. 
   The template uses 'fill="url(#wave-gradient)"' for the last one.
*/
.parallax > use:nth-child(4) {
  animation-delay: -5s;
  animation-duration: 20s;
  fill: rgba(31, 29, 43, 0.8); /* Fade into bg color at bottom */
}

@keyframes move-forever {
  0% {
    transform: translate3d(-90px, 0, 0);
  }
  100% {
    transform: translate3d(85px, 0, 0);
  }
}

.content-wrapper {
  position: relative;
  z-index: 1;
}

/* Quote Section Styles */
.quote-section {
  padding: 80px 20px 20px; /* Reduced bottom padding */
  text-align: center;
  position: relative;
}

.quote-section .section-title {
  margin-bottom: 0; /* Remove bottom margin to bring text closer */
}

/* Override Attractions Section Padding to bring it closer */
:deep(.attractions-section) {
  padding-top: 20px !important;
}
</style>
