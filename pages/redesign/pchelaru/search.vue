<script lang="ts" setup>
import { klBooks, klPath, klProducts } from '~/utils/pchelaru'
import { klAnswers, klArticles } from '~/utils/pchelaru.data'

useSeoMeta({ title: 'Поиск | Пасека Калёнова, концепт редизайна' })
const route = useRoute()
const router = useRouter()
const q = ref('')
const said = ref('')
watch(
  () => route.query.q,
  (v) => (q.value = said.value = String(v ?? '')),
)
onMounted(() => (q.value = said.value = String(route.query.q ?? '')))
const norm = (s: string) => s.toLowerCase().replace(/ё/g, 'е')
// Основа слова без окончания: «матки» находит «матку» и «маток»
const stem = (w: string) => (w.length > 5 ? w.slice(0, -2) : w.length > 4 ? w.slice(0, -1) : w)
const found = computed(() => {
  const ws = norm(said.value).split(/\s+/).filter((w) => w.length > 1).map(stem)
  if (!ws.length) return []
  const all = [
    ...klProducts.map((p) => ({ n: p.n, to: klPath(`/product/${p.id}`), u: '', k: 'Магазин', t: p.short + p.text.join(' ') })),
    ...klBooks.map((b) => ({ n: b.n, to: klPath(`/books/${b.id}`), u: '', k: 'Книги', t: b.lead + b.text.join(' ') + b.list.join(' ') })),
    { n: 'Семинары на пасеке', to: klPath('/seminars'), u: '', k: 'Пасека', t: 'обучение курсы экскурсия роение' },
    { n: 'Доставка и оплата', to: klPath('/delivery'), u: '', k: 'Пасека', t: 'почта москва метро среда' },
    ...klArticles.map((a) => ({ n: a.t, to: a.id ? klPath(`/articles/${a.id}`) : '', u: a.u, k: a.s, t: '' })),
    ...klAnswers.map((a) => ({ n: a.q, to: klPath('/ask'), u: '', k: 'Спроси Калёнова', t: a.a })),
  ]
  return all.map((x) => ({ x, s: ws.every((w) => norm(x.n).includes(w)) ? 2 : ws.every((w) => norm(x.n + ' ' + x.t).includes(w)) ? 1 : 0 })).filter((r) => r.s).sort((a, b) => b.s - a.s).map((r) => r.x)
})
const go = () => router.push({ path: klPath('/search'), query: { q: q.value.trim() } })
</script>

<template>
  <div class="kl-wrap kl-page">
    <div class="kl-page__head"><h1 class="kl-h1">Поиск</h1></div>
    <form class="kl-find kl-find--page" role="search" @submit.prevent="go">
      <input v-model="q" type="search" placeholder="Например, роение" aria-label="Поиск по сайту" />
      <button type="submit" class="kl-btn kl-btn--main">Найти</button>
    </form>
    <ul v-if="found.length" class="kl-rows">
      <li v-for="(f, i) in found" :key="i">
        <NuxtLink v-if="f.to" :to="f.to"><span>{{ f.n }}<small>{{ f.k }}</small></span></NuxtLink>
        <a v-else :href="f.u" target="_blank" rel="noopener"><span>{{ f.n }}<small>{{ f.k }}</small></span></a>
      </li>
    </ul>
    <p v-else-if="said" class="kl-lead">По запросу «{{ said }}» ничего не нашлось. Попробуйте одно слово: матка, зимовка, молочко.</p>
  </div>
</template>

<style lang="scss">
.kl .kl-find--page {
  max-width: 720px;
  padding-bottom: 32px;
}
</style>
