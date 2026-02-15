<template>
  <div
    class="contest-post"
    @mouseenter="isHovering = true"
    @mouseleave="isHovering = false"
  >
    <a
      :href="post.embed_url"
      target="_blank"
      rel="noopener noreferrer"
      class="post-link"
    >
      <div class="post-thumbnail">
        <template v-if="isHovering && post.platform === 'youtube'">
          <iframe
            :src="embedUrl"
            title="YouTube video player"
            frameborder="0"
            allow="
              accelerometer;
              autoplay;
              clipboard-write;
              encrypted-media;
              gyroscope;
              picture-in-picture;
              web-share;
            "
            allowfullscreen
            class="hover-video"
          ></iframe>
        </template>
        <template v-else>
          <img :src="post.thumbnail_url" :alt="post.title" loading="lazy" />
          <div class="play-overlay">
            <i class="fas fa-play"></i>
          </div>
          <span class="platform-badge">
            <i
              :class="
                post.platform === 'youtube'
                  ? 'fab fa-youtube'
                  : 'fab fa-instagram'
              "
            ></i>
          </span>
        </template>
      </div>
      <div class="post-info">
        <p class="post-title">{{ post.title }}</p>
        <span class="post-author">{{ post.author_name }}</span>
      </div>
    </a>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

const props = defineProps({
  post: {
    type: Object,
    required: true,
  },
});

const isHovering = ref(false);

const embedUrl = computed(() => {
  const videoId = props.post.post_id;
  return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&disablekb=1&modestbranding=1`;
});
</script>

<style scoped>
.contest-post {
  border-radius: 12px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition:
    transform 0.3s,
    border-color 0.3s;
  height: 100%;
}

.contest-post:hover {
  transform: translateY(-4px);
  border-color: rgba(255, 255, 255, 0.2);
}

.post-link {
  text-decoration: none;
  color: inherit;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.post-thumbnail {
  position: relative;
  aspect-ratio: 9 / 16;
  overflow: hidden;
  background: rgba(0, 0, 0, 0.3);
}

.post-thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.contest-post:hover .post-thumbnail img {
  transform: scale(1.05);
}

.play-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 50px;
  height: 50px;
  background: rgba(0, 0, 0, 0.6);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s;
}

.contest-post:hover .play-overlay {
  opacity: 1;
}

.play-overlay i {
  color: #fff;
  font-size: 1.2rem;
  margin-left: 3px;
}

.hover-video {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none; /* Let clicks pass through to the link */
}

.platform-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  background: rgba(0, 0, 0, 0.6);
  border-radius: 6px;
  padding: 4px 8px;
  font-size: 0.9rem;
}

.platform-badge .fa-youtube {
  color: #ff0000;
}

.platform-badge .fa-instagram {
  color: #e4405f;
}

.post-info {
  padding: 12px;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.post-title {
  font-size: 0.85rem;
  color: #fff;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 6px;
}

.post-author {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.4);
  margin-top: auto;
}
</style>
