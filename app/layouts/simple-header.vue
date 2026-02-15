<template>
  <div>
    <header class="simple-header">
      <div class="logo">
        <NuxtLink to="/">
          <img
            src="/hirono-emblem.png"
            alt="洋野町ロゴ"
            style="height: 32px; width: auto; object-fit: contain"
          />
        </NuxtLink>
      </div>
    </header>
    <slot />
    <AppFooter />
  </div>
</template>

<style scoped>
.simple-header {
  display: flex;
  align-items: center;
  padding: 10px 40px;
  position: fixed;
  width: 100%;
  top: 0;
  z-index: 1000;
  background: rgba(31, 29, 43, 0.8);
  backdrop-filter: blur(10px);
}

@media (max-width: 600px) {
  .simple-header {
    justify-content: center;
  }
}
</style>
