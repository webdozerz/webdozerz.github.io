<script lang="ts" setup>
import { mpMenu, mpPath } from '~/utils/medpolyana'
import { mpProducts } from '~/utils/medpolyana.data'
import MpCard from '~/components/redesign/medpolyana/MpCard.vue'

useSeoMeta({ title: 'Поиск | Медовая поляна, концепт редизайна' })
const route = useRoute()
const router = useRouter()
const norm = (s: string) => s.toLowerCase().replace(/ё/g, 'е')
const q = ref('')
watch(
  () => route.query.q,
  (v) => (q.value = String(v ?? '')),
)
onMounted(() => (q.value = String(route.query.q ?? '')))
const found = computed(() => {
  const s = norm(q.value.trim())
  return s.length < 2 ? [] : mpProducts.filter((p) => norm([p.n, p.short, ...p.text.slice(0, 2)].join(' ')).includes(s))
})
const pages = computed(() => (q.value.trim().length < 2 ? [] : mpMenu.filter((m) => norm(m.n).includes(norm(q.value.trim())))))
const go = () => router.replace({ query: { q: q.value.trim() } })
</script>

<template>
  <div class="mp-wrap mp-page">
    <div class="mp-page__head">
      <h1 class="mp-h1">Поиск</h1>
      <form class="mp-find mp-find--page" role="search" @submit.prevent="go">
        <input v-model="q" type="search" placeholder="Например, перга" aria-label="Поиск по сайту" />
        <button type="submit" class="mp-btn mp-btn--main">Найти</button>
      </form>
    </div>
    <p v-if="q.trim().length > 1 && !found.length && !pages.length" class="mp-lead">По запросу «{{ q }}» ничего нет. Попробуйте «липовый» или «прополис».</p>
    <p v-for="m in pages" :key="m.to"><NuxtLink :to="mpPath(m.to)" class="mp-link">{{ m.n }}</NuxtLink></p>
    <div class="mp-grid"><MpCard v-for="p in found" :key="p.id" :p="p" /></div>
  </div>
</template>

<style lang="scss">
.mp .mp-find--page {
  max-width: 640px;
  margin-top: 28px;
}
</style>
