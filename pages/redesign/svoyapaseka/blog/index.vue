<script lang="ts" setup>
import PzPostCard from '~/components/redesign/svoyapaseka/PzPostCard.vue'

useSeoMeta({ title: 'Блог | Пасека Здоровья Букиных, концепт' })
</script>

<template>
  <div class="pz-wrap pz-page">
    <header class="pz-page__head"><h1 class="pz-h1">Блог</h1></header>
    <div class="pz-posts"><PzPostCard v-for="p in pzPosts" :key="p.id" :p="p" /></div>
    <p class="pz-sec"><a :href="`${PZ_ORIG}blog`" target="_blank" rel="noopener" class="pz-link">Все 57 статей на svoyapaseka.ru</a></p>
  </div>
</template>
