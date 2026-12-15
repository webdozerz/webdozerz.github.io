<script lang="ts" setup>
import { chKits, chPath, chSearch } from '~/utils/cleverhobby'
import ChCard from '~/components/redesign/cleverhobby/ChCard.vue'
import ChIcon from '~/components/redesign/cleverhobby/ChIcon.vue'

const route = useRoute()
const router = useRouter()
const q = ref(typeof route.query.q === 'string' ? route.query.q : '')
const asked = computed(() => (typeof route.query.q === 'string' ? route.query.q : ''))
const found = computed(() => (asked.value.trim() ? chSearch(asked.value) : []))
watch(asked, (v) => (q.value = v))
const go = () => router.replace({ query: q.value.trim() ? { q: q.value.trim() } : {} })
useSeoMeta({ title: 'Поиск — Клевер | Концепт редизайна' })
</script>

<template>
  <div class="ch-wrap ch-page">
    <nav class="ch-crumbs" aria-label="Навигация">
      <NuxtLink :to="chPath()">Главная</NuxtLink>
      <span>Поиск</span>
    </nav>
    <h1>Поиск</h1>
    <form class="ch-find__field ch-search" role="search" @submit.prevent="go">
      <ChIcon name="search" />
      <input v-model="q" type="search" placeholder="Название, артикул или техника" aria-label="Что ищем" />
      <button type="submit" class="ch-btn ch-btn--main">Найти</button>
    </form>
    <p v-if="asked" class="ch-search__count">
      Найдено по запросу «{{ asked }}»: {{ chKits(found.length) }}<template v-if="!found.length">. Попробуйте «оригами», «браслет» или артикул вроде «АА 05-605».</template>
    </p>
    <div v-if="found.length" class="ch-grid">
      <ChCard v-for="p in found" :key="p.id" :p="p" sec />
    </div>
  </div>
</template>

<style lang="scss">
.ch .ch-search {
  max-width: 760px;
  margin-top: 28px;
  &__count {
    margin: 24px 0 32px;
    color: var(--ch-muted);
  }
}
</style>
