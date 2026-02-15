<template>
  <footer>
    <div class="footer-compact">
      <div class="footer-links-row">
        <a href="#">About</a>
        <a href="#">Town overview</a>
        <a href="#">Map</a>
        <a href="#">News</a>
        <a href="#">Events</a>
        <span class="separator">|</span>
        <a href="#contact" class="contact-link">このサイトに関するご相談</a>
      </div>

      <div class="footer-bottom">
        <div class="footer-logo-small">Hirono.ly</div>
        <div class="social-icons-small">
          <a href="#"><i class="fab fa-instagram"></i></a>
          <a href="#"><i class="fab fa-twitter"></i></a>
          <a href="#"><i class="fab fa-facebook-f"></i></a>
        </div>
        <p class="copyright-text">&copy; 2026 Hirono Town Introduction Site.</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
footer {
  /* Scoped override to ensure consistency if global styles are slow to apply or overridden */
  background-color: #1f1d2b !important;
}

.footer-links-row a,
.footer-logo-small,
.social-icons-small a,
.copyright-text {
  color: #ffffff !important;
  opacity: 0.8;
}

.separator {
  color: rgba(255, 255, 255, 0.3) !important;
}

.footer-links-row a:hover,
.social-icons-small a:hover {
  opacity: 1;
  color: #60a5fa !important;
}
</style>
