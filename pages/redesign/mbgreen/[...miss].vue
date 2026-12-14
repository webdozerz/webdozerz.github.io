<script lang="ts" setup>
import { mgPath, mgSections } from '~/utils/mbgreen'

useSeoMeta({ title: 'Страница не найдена — Green Mebel | Концепт редизайна' })
</script>

<template>
  <div class="mg-page mg-wrap">
    <div class="mg-empty">
      <h2>Запрашиваемая страница не найдена</h2>
      <p>Возможно, ссылка устарела. Начните с каталога или поиска в шапке.</p>
      <div class="mg-chips">
        <NuxtLink v-for="s in mgSections" :key="s.slug" :to="mgPath(`/catalog/${s.slug}`)" class="mg-chip">{{ s.short }}</NuxtLink>
      </div>
      <NuxtLink :to="mgPath()" class="mg-btn mg-btn--main">На главную</NuxtLink>
    </div>
  </div>
</template>
