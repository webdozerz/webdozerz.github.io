<script lang="ts" setup>
import { mgPath } from '~/utils/mbgreen'
import { mgPolicy } from '~/utils/mbgreen.texts'

useSeoMeta({ title: 'Политика обработки персональных данных — Green Mebel | Концепт редизайна' })
const parts = mgPolicy.map((p) => {
  const m = p.match(/^(\d{1,2}\. [^А-ЯЁ]*?[А-ЯЁ][^.]*?)(?= [А-ЯЁ«])/)
  return m && m[1].length < 90 && parseInt(m[1]) < 10 ? { h: m[1], t: p.slice(m[1].length).trim() } : { h: '', t: p }
})
</script>

<template>
  <div class="mg-page mg-wrap">
    <nav class="mg-crumbs" aria-label="Навигация">
      <NuxtLink :to="mgPath()">Главная</NuxtLink>
      <span>Политика конфиденциальности</span>
    </nav>
    <article class="mg-prose">
      <h1>Политика в отношении обработки персональных данных</h1>
      <template v-for="(p, i) in parts" :key="i">
        <h2 v-if="p.h">{{ p.h }}</h2>
        <p>{{ p.t }}</p>
      </template>
    </article>
  </div>
</template>
