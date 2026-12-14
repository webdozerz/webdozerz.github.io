<script lang="ts" setup>
import { mgPath } from '~/utils/mbgreen'
import { mgInterview, mgIvIntro, mgIvTitle } from '~/utils/mbgreen.texts'

useSeoMeta({ title: 'Интервью для Hotelier.PRO — Green Mebel | Концепт редизайна' })
const lead = mgIvIntro.slice(mgIvIntro.indexOf('Хостельный'))
const head = mgIvIntro.slice(0, mgIvIntro.indexOf('Хостельный')).trim()
</script>

<template>
  <div class="mg-page mg-wrap">
    <nav class="mg-crumbs" aria-label="Навигация">
      <NuxtLink :to="mgPath()">Главная</NuxtLink>
      <span><NuxtLink :to="mgPath('/press')">Пресса и видео</NuxtLink></span>
      <span>Интервью для Hotelier.PRO</span>
    </nav>
    <article class="mg-prose mg-iv">
      <p class="mg-iv__by">{{ mgIvTitle }}</p>
      <h1>{{ head }}</h1>
      <p class="mg-iv__lead">{{ lead }}</p>
      <div v-for="([who, text], i) in mgInterview" :key="i" class="mg-iv__q" :class="{ 'is-q': who.includes('Hotelier') }">
        <b>{{ who.replace(' / Green Mebel', '').replace(' / Hotelier.PRO', '') }}</b>
        <p>{{ text }}</p>
      </div>
    </article>
  </div>
</template>

<style lang="scss">
.mg {
  .mg-iv {
    h1 {
      font-size: clamp(28px, 3vw, 40px);
    }
    &__by {
      color: var(--mg-muted);
      font-size: 14px;
    }
    &__lead {
      font-size: 18px;
    }
    &__q {
      display: grid;
      gap: 4px;
      b {
        font-weight: 600;
        font-size: 15px;
      }
      &.is-q {
        margin-top: 18px;
        p {
          font-weight: 500;
        }
        b {
          color: var(--mg-muted);
        }
      }
    }
  }
}
</style>
