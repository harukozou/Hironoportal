<template>
  <header :class="{ scrolled: isScrolled }">
    <div class="logo">
      <NuxtLink to="/">
        <img
          src="/hirono-emblem.png"
          alt="洋野町ロゴ"
          style="height: 32px; width: auto; object-fit: contain"
        />
      </NuxtLink>
    </div>
    <nav>
      <ul v-if="isShopPage">
        <li>
          <a href="#about" @click.prevent="scrollTo('#about')">お店について</a>
        </li>
        <li>
          <a href="#menu" @click.prevent="scrollTo('#menu')"
            >おすすめメニュー</a
          >
        </li>
        <li><a href="#info" @click.prevent="scrollTo('#info')">店舗情報</a></li>
        <li>
          <a href="#access" @click.prevent="scrollTo('#access')">アクセス</a>
        </li>
      </ul>
      <ul v-else-if="isWoodcraftPage" class="woodcraft-nav">
        <li>
          <a href="#about" @click.prevent="scrollTo('#about')">大野木工とは</a>
        </li>
        <li>
          <a href="#craft" @click.prevent="scrollTo('#craft')">製作工程</a>
        </li>
        <li>
          <a href="#products" @click.prevent="scrollTo('#products')"
            >主な製品</a
          >
        </li>
      </ul>
      <ul v-else-if="isStarrySkyPage" class="woodcraft-nav">
        <li><a href="#about" @click.prevent="scrollTo('#about')">概要</a></li>
        <li>
          <a href="#spots" @click.prevent="scrollTo('#spots')">観測スポット</a>
        </li>
        <li>
          <a href="#access" @click.prevent="scrollTo('#access')">アクセス</a>
        </li>
      </ul>
      <ul v-else-if="isSeafoodPage" class="woodcraft-nav">
        <li>
          <a href="#uni-farm" @click.prevent="scrollTo('#uni-farm')"
            >うに牧場</a
          >
        </li>
        <li>
          <a href="#products" @click.prevent="scrollTo('#products')"
            >旬の海産物</a
          >
        </li>
        <li><a href="#eat" @click.prevent="scrollTo('#eat')">食べる</a></li>
      </ul>
      <ul v-else-if="!isContestPage">
        <li><NuxtLink to="/diagnosis">観光診断</NuxtLink></li>

        <li>
          <a href="#attractions" @click.prevent="scrollTo('#attractions')"
            >魅力</a
          >
        </li>
        <li>
          <a href="#shops" @click.prevent="scrollTo('#shops')">お店紹介</a>
        </li>
        <li>
          <a href="#contest" @click.prevent="scrollTo('#contest')"
            >フォトコンテスト</a
          >
        </li>
      </ul>
    </nav>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";

const route = useRoute();
const isScrolled = ref(false);
const isShopPage = computed(() => route.path.startsWith("/shops/"));
const isWoodcraftPage = computed(
  () => route.path === "/attractions/ohno-woodcraft",
);
const isStarrySkyPage = computed(
  () => route.path === "/attractions/starry-sky",
);
const isSeafoodPage = computed(() => route.path === "/attractions/seafood");
const isContestPage = computed(() => route.path === "/contest");
const isAttractionPage = computed(() => route.path.startsWith("/attractions/"));

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50;
};

const scrollTo = (selector) => {
  const el = document.querySelector(selector);
  if (el) {
    const headerOffset = 80;
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top, behavior: "smooth" });
  }
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style scoped>
header.scrolled {
  background: rgba(31, 29, 43, 0.95) !important;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.woodcraft-nav a {
  font-family: "Zen Old Mincho", serif;
  letter-spacing: 0.05em;
}
</style>
