<script lang="ts" setup>
import { mgPath, mgVideos } from '~/utils/mbgreen'
import { mgIvIntro } from '~/utils/mbgreen.texts'
import MgIcon from '~/components/redesign/mbgreen/MgIcon.vue'

useSeoMeta({ title: 'Пресса о нас и видео — Green Mebel | Концепт редизайна' })
const playing = ref('')
const videos = mgVideos.slice(1)
</script>

<template>
  <div class="mg-page mg-wrap">
    <nav class="mg-crumbs" aria-label="Навигация">
      <NuxtLink :to="mgPath()">Главная</NuxtLink>
      <span>Пресса и видео</span>
    </nav>
    <div class="mg-page__head">
      <h1>Пресса о нас и видео</h1>
    </div>

    <NuxtLink :to="mgPath('/interview')" class="mg-press">
      <span class="mg-press__src">Hotelier.PRO</span>
      <h2>Реалии хостельного бизнеса. Локация, аренда, целевая аудитория и мебель</h2>
      <p>{{ mgIvIntro.slice(mgIvIntro.indexOf('Хостельный'), mgIvIntro.indexOf('Не определены')).trim() }} Интервью с директором Green Mebel Михаилом Калашниковым и Ильёй Щаклиным.</p>
      <span class="mg-link">Читать интервью</span>
    </NuxtLink>

    <h2 class="mg-press__vh">Видео</h2>
    <div class="mg-press__videos">
      <figure v-for="v in videos" :key="v.id">
        <div class="mg-video">
          <iframe v-if="playing === v.id" :src="`https://www.youtube.com/embed/${v.id}?autoplay=1`" :title="v.t" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen />
          <button v-else type="button" :aria-label="`Смотреть: ${v.t}`" @click="playing = v.id">
            <img :src="`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`" alt="" loading="lazy" />
            <span><MgIcon name="play" /></span>
          </button>
        </div>
        <figcaption>{{ v.t }}</figcaption>
      </figure>
    </div>
  </div>
</template>

<style lang="scss">
.mg {
  .mg-press {
    display: grid;
    gap: 14px;
    justify-items: start;
    background: var(--mg-pale);
    border-radius: var(--mg-panel);
    padding: 48px;
    max-width: 980px;
    &__src {
      font-size: 14px;
      color: var(--mg-muted);
    }
    h2 {
      font-size: clamp(24px, 2.4vw, 32px);
    }
    p {
      color: var(--mg-muted);
      max-width: 760px;
    }
    &:hover h2 {
      color: var(--mg-green);
    }
    &__vh {
      font-size: clamp(26px, 2.4vw, 32px);
      margin: 72px 0 28px;
    }
    &__videos {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 24px;
      figure {
        display: grid;
        gap: 12px;
        align-content: start;
      }
      figcaption {
        font-size: 15px;
      }
    }
  }
  @media (max-width: 989px) {
    .mg-press__videos {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  @media (max-width: 768px) {
    .mg-press {
      padding: 28px 20px;
      border-radius: 24px;
    }
  }
}
</style>
