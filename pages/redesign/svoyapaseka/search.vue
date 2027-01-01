<script lang="ts" setup>
import PzCard from '~/components/redesign/svoyapaseka/PzCard.vue'

useSeoMeta({ title: 'Поиск | Пасека Здоровья Букиных, концепт' })
const route = useRoute()
const router = useRouter()
// Страница собирается статически без запроса, поэтому читаем его уже в браузере
const ready = ref(false)
const q = ref('')
const sec = ref('')
const asked = computed(() => (ready.value ? String(route.query.q ?? '') : ''))
onMounted(() => (ready.value = true))
watch(asked, (v) => ((q.value = v), (sec.value = '')), { immediate: true })
const found = computed(() => (asked.value.trim() ? pzSearch(asked.value) : []))
const secs = computed(() => pzSections.map((s) => ({ ...s, k: found.value.filter((p) => p.c === s.id).length })).filter((s) => s.k))
const list = computed(() => found.value.filter((p) => !sec.value || p.c === sec.value))
const go = () => q.value.trim() && router.push({ path: route.path, query: { q: q.value.trim() } })
</script>

<template>
  <div class="pz-wrap pz-page">
    <header class="pz-page__head"><h1 class="pz-h1">Поиск</h1></header>
    <form class="pz-find pz-searchform" role="search" @submit.prevent="go"><input v-model="q" class="pz-input" type="search" placeholder="Например, гречишный мёд" aria-label="Что ищем" /><button type="submit" class="pz-btn pz-btn--main">Найти</button></form>
    <template v-if="asked">
      <p class="pz-lead pz-searchform">{{ found.length ? `По запросу «${asked}» ${pzPlural(found.length, 'нашёлся', 'нашлось', 'нашлось')} ${found.length} ${pzPlural(found.length, 'товар', 'товара', 'товаров')}` : `По запросу «${asked}» ничего нет. Попробуйте название сорта или раздела.` }}</p>
      <div v-if="secs.length > 1" class="pz-pills">
        <button type="button" :class="{ on: !sec }" @click="sec = ''">Все</button>
        <button v-for="s in secs" :key="s.id" type="button" :class="{ on: sec === s.id }" @click="sec = s.id">{{ s.n }}, {{ s.k }}</button>
      </div>
      <div class="pz-grid"><PzCard v-for="p in list" :key="p.id" :p="p" /></div>
    </template>
  </div>
</template>

<style lang="scss">
.pz .pz-searchform {
  margin-bottom: 32px;
}
</style>
