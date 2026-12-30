<script lang="ts" setup>
import { KL_ORIG, klContacts, klImg } from '~/utils/pchelaru'
import { klVideos } from '~/utils/pchelaru.data'

useSeoMeta({ title: 'Видео новости от Калёнова | Концепт редизайна' })
</script>

<template>
  <div class="kl-wrap kl-page">
    <div class="kl-page__head">
      <h1 class="kl-h1">Видео новости от Калёнова</h1>
      <p class="kl-lead">Разборы и передачи «Спроси Калёнова». Открываются на <a :href="klContacts.sponsr" target="_blank" rel="noopener" class="kl-link">Sponsr</a>, <a :href="klContacts.dzen" target="_blank" rel="noopener" class="kl-link">Дзене</a> и <a :href="klContacts.youtube" target="_blank" rel="noopener" class="kl-link">YouTube</a>.</p>
    </div>
    <div class="kl-video">
      <a v-for="v in klVideos" :key="v.u" :href="v.u" target="_blank" rel="noopener">
        <img :src="klImg(v.s)" alt="" width="640" height="360" loading="lazy" />
        <b>{{ v.t }}</b>
        <small>{{ v.d }}</small>
      </a>
    </div>
    <a :href="`${KL_ORIG}video-novosti-ot-kalenova`" target="_blank" rel="noopener" class="kl-btn kl-btn--soft kl-video__all">Вся видеолента</a>
  </div>
</template>

<style lang="scss">
.kl {
  .kl-video {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 48px 24px;
    a {
      text-decoration: none;
      &:hover b {
        color: var(--kl-main);
      }
    }
    img {
      width: 100%;
      height: auto;
      aspect-ratio: 16 / 9;
      object-fit: cover;
      border-radius: 20px;
      background: var(--kl-pale);
    }
    b {
      display: block;
      margin-top: 16px;
      font-size: 18px;
      line-height: 1.35;
    }
    small {
      display: block;
      margin-top: 6px;
      font-size: 14px;
      color: var(--kl-muted);
    }
  }
  .kl-video__all {
    margin-top: 48px;
  }
}
@media (max-width: 989px) {
  .kl .kl-video {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 576px) {
  .kl {
    .kl-video {
      grid-template-columns: minmax(0, 1fr);
      gap: 32px;
    }
    .kl-video__all {
      white-space: normal;
    }
  }
}
</style>
