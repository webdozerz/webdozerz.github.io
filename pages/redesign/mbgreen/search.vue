<script lang="ts" setup>
// Страница поиска, как у их OpenCart: запрос, раздел, «Искать в подкатегориях», «Искать в описании»
import { mgPath, mgSections, mgSearch } from '~/utils/mbgreen'
import { mgProducts } from '~/utils/mbgreen.data'
import MgCard from '~/components/redesign/mbgreen/MgCard.vue'

useSeoMeta({ title: 'Поиск — Green Mebel | Концепт редизайна' })
const route = useRoute()
const router = useRouter()
const q = ref(String(route.query.q ?? ''))
const cat = ref(String(route.query.cat ?? ''))
const subs = ref(true)
const inDesc = ref(false)
watch(
  () => route.query.q,
  (v) => (q.value = String(v ?? '')),
)
const found = computed(() => {
  const s = String(route.query.q ?? '').trim()
  if (!s) return []
  let r = mgSearch(s)
  if (inDesc.value) {
    const w = s.toLowerCase()
    const extra = mgProducts.filter((p) => !r.includes(p) && p.desc.join(' ').toLowerCase().includes(w))
    r = [...r, ...extra]
  }
  if (cat.value) r = r.filter((p) => p.sec === cat.value || (subs.value && p.subs.includes(cat.value)))
  return r
})
const go = () => router.push({ path: mgPath('/search'), query: { q: q.value.trim() || undefined } })
</script>

<template>
  <div class="mg-page mg-wrap">
    <nav class="mg-crumbs" aria-label="Навигация">
      <NuxtLink :to="mgPath()">Главная</NuxtLink>
      <span>Поиск</span>
    </nav>
    <div class="mg-page__head">
      <h1>{{ route.query.q ? `Поиск: ${route.query.q}` : 'Поиск' }}</h1>
    </div>
    <form class="mg-sform" @submit.prevent="go">
      <label class="mg-field"><span>Что ищем</span><input v-model="q" type="search" placeholder="Например, кровать 80х190" /></label>
      <label class="mg-field">
        <span>Раздел</span>
        <select v-model="cat">
          <option value="">Все разделы</option>
          <option v-for="s in mgSections" :key="s.slug" :value="s.slug">{{ s.n }}</option>
          <option v-for="s in mgSections[0].subs" :key="s.slug" :value="s.slug">Кровати: {{ s.n }}</option>
        </select>
      </label>
      <button type="submit" class="mg-btn mg-btn--main">Искать</button>
      <div class="mg-sform__checks">
        <label class="mg-check"><input v-model="subs" type="checkbox" /> <span>Искать в подкатегориях</span></label>
        <label class="mg-check"><input v-model="inDesc" type="checkbox" /> <span>Искать в описании товаров</span></label>
      </div>
    </form>
    <p v-if="route.query.q" class="mg-sform__count">Найдено в выборке концепта: {{ found.length }}</p>
    <div v-if="found.length" class="mg-grid">
      <MgCard v-for="p in found" :key="p.id" :p="p" />
    </div>
    <div v-else-if="route.query.q" class="mg-empty">
      <h2>Нет товаров, которые соответствуют критериям поиска</h2>
      <p>Попробуйте написать короче: «кровать», «матрас 80х190», «сейф».</p>
    </div>
  </div>
</template>

<style lang="scss">
.mg {
  .mg-sform {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr) auto;
    gap: 16px;
    align-items: end;
    margin-bottom: 20px;
    &__checks {
      grid-column: 1 / -1;
      display: flex;
      gap: 12px 28px;
      flex-wrap: wrap;
    }
    &__count {
      color: var(--mg-muted);
      margin-bottom: 28px;
    }
  }
  @media (max-width: 768px) {
    .mg-sform {
      grid-template-columns: minmax(0, 1fr);
    }
  }
}
</style>
