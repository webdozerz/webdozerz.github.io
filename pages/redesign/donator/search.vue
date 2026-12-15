<script lang="ts" setup>
// Результаты поиска по сайту: проекты, материалы, новости
import { dnImg, dnPath, dnSearch } from '~/utils/donator'
import DnCard from '~/components/redesign/donator/DnCard.vue'
const route = useRoute()
const router = useRouter()
useSeoMeta({ title: 'Поиск — Донатор | Концепт редизайна' })
const q = ref(String(route.query.q ?? ''))
watch(() => route.query.q, (v) => (q.value = String(v ?? '')))
const res = computed(() => dnSearch(String(route.query.q ?? '')))
const n = computed(() => res.value.projects.length + res.value.mats.length + res.value.news.length)
const go = () => router.replace({ query: { q: q.value.trim() || undefined } })
</script>

<template>
  <div class="dn-wrap dn-top">
    <nav class="dn-crumbs" aria-label="Хлебные крошки"><NuxtLink :to="dnPath()">Главная</NuxtLink></nav>
    <h1 class="dn-title">Поиск</h1>
    <form class="dn-find__field dn-res__form" role="search" @submit.prevent="go">
      <input v-model="q" type="search" placeholder="Номер проекта, цвет или материал" aria-label="Поиск по сайту" />
      <button type="submit" class="dn-btn dn-btn--main">Найти</button>
    </form>
    <p v-if="route.query.q" class="dn-res__sum">
      <template v-if="n">По запросу «{{ route.query.q }}» нашлось: {{ n }}</template>
      <template v-else>К сожалению, по запросу «{{ route.query.q }}» ничего не найдено. Попробуйте номер проекта или «эмаль».</template>
    </p>
    <section v-if="res.projects.length" class="dn-res__block">
      <h2 class="dn-h2">Проекты <small>{{ res.projects.length }}</small></h2>
      <div class="dn-grid">
        <DnCard v-for="p in res.projects.slice(0, 24)" :key="p.id" :p="p" />
      </div>
    </section>
    <section v-if="res.mats.length" class="dn-res__block">
      <h2 class="dn-h2">Материалы <small>{{ res.mats.length }}</small></h2>
      <div class="dn-res__list">
        <NuxtLink v-for="m in res.mats" :key="m.gid" :to="dnPath(`/materials/${m.gid}`)">
          <img v-if="m.sw[0]" :src="dnImg(m.sw[0].img)" alt="" width="48" height="64" />
          <span>{{ m.n }}</span>
        </NuxtLink>
      </div>
    </section>
    <section v-if="res.news.length" class="dn-res__block">
      <h2 class="dn-h2">Новости <small>{{ res.news.length }}</small></h2>
      <div class="dn-res__list">
        <NuxtLink v-for="x in res.news" :key="x.id" :to="dnPath(`/news/${x.id}`)">
          <span>{{ x.t }} <small>{{ x.date }}</small></span>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
