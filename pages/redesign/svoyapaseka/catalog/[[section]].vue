<script lang="ts" setup>
import type { PzProduct } from '~/utils/svoyapaseka'
import PzCard from '~/components/redesign/svoyapaseka/PzCard.vue'

const route = useRoute()
const router = useRouter()
const sec = computed(() => pzSections.find((s) => s.id === route.params.section))
if (route.params.section && !sec.value) throw createError({ statusCode: 404, statusMessage: 'Такого раздела нет' })
const sub = computed(() => String(route.query.sub ?? ''))
const hit = computed(() => route.query.mark === 'hit')
const title = computed(() => (hit.value ? 'Хиты продаж' : sec.value?.n ?? 'Все товары'))
useSeoMeta({ title: () => `${title.value} | Пасека Здоровья Букиных, концепт` })

const KEYS = { region: 'Регион сбора', taste: 'Вкус', aroma: 'Аромат', color: 'Цвет', cons: 'Консистенция' } as const
type Key = keyof typeof KEYS
const empty = () => ({ from: '', to: '', region: '', taste: '', aroma: '', color: '', cons: '' })
const f = reactive<Record<string, string>>(empty())
const sort = ref('')
const view = ref<'grid' | 'list'>('grid')
const open = ref(false)
const shown = ref(24)
const reset = () => Object.assign(f, empty())
watch(
  () => route.fullPath,
  () => {
    reset()
    shown.value = 24
  },
)
watch([f, sort], () => (shown.value = 24))

const base = computed(() => pzAll.filter((p) => (!sec.value || p.c === sec.value.id) && (!sub.value || p.sub === sub.value) && (!hit.value || p.badge === 'Хит')))
const options = computed(() =>
  (Object.keys(KEYS) as Key[])
    .map((k) => ({ k, n: KEYS[k], list: [...new Set(base.value.map((p) => p[k]).filter(Boolean) as string[])].sort() }))
    .filter((o) => o.list.length > 1),
)
const priced = computed(() => base.value.some((p) => pzMin(p)))
const active = computed(() => Object.values(f).filter(Boolean).length)
const sorts: Record<string, (a: PzProduct, b: PzProduct) => number> = {
  cheap: (a, b) => (pzMin(a) || 1e9) - (pzMin(b) || 1e9),
  rich: (a, b) => pzMin(b) - pzMin(a),
  az: (a, b) => a.n.localeCompare(b.n, 'ru'),
  za: (a, b) => b.n.localeCompare(a.n, 'ru'),
  rate: (a, b) => (b.r ?? 0) - (a.r ?? 0) || (b.rn ?? 0) - (a.rn ?? 0),
}
const list = computed(() => {
  const r = base.value.filter((p) => {
    const m = pzMin(p)
    if (f.from && m < +f.from) return false
    if (f.to && (!m || m > +f.to)) return false
    return (Object.keys(KEYS) as Key[]).every((k) => !f[k] || p[k] === f[k])
  })
  return sorts[sort.value] ? [...r].sort(sorts[sort.value]) : r
})
const total = computed(() => (sub.value || hit.value ? 0 : sec.value?.count ?? PZ_TOTAL))
const orig = computed(() => (sec.value ? { med: 'naturalnyi-med', molochko: 'matochnoe-molochko', perga: 'perga', propolis: 'propolis', pyltsa: 'pyltsa-tsvetochnaya', vosk: 'vosk-pchelinyi', trutnevoe: 'trutnevoe-molochko', chay: 'chai', produkty: 'produkty-pchelovodstva' }[sec.value.id] : ''))
const origLink = computed(() => (orig.value ? `${PZ_ORIG}categories/${orig.value}` : `${PZ_ORIG}catalog`))
const go = (s: string) => router.push({ path: route.path, query: s ? { sub: s } : {} })
</script>

<template>
  <div class="pz-wrap pz-page">
    <header class="pz-page__head">
      <h1 class="pz-h1">{{ title }}</h1>
      <p v-if="sec?.id === 'pchelovodam'" class="pz-lead">Эти товары привозим под заказ. Оставьте заявку, пришлём письмо с точной ценой и ссылкой на оплату.</p>
    </header>

    <nav v-if="!sec" class="pz-pills" aria-label="Разделы">
      <NuxtLink v-for="c in pzSections" :key="c.id" :to="pzPath(`/catalog/${c.id}`)">{{ c.n }}</NuxtLink>
    </nav>
    <div v-else-if="sec.sub.length" class="pz-pills">
      <button type="button" :class="{ on: !sub }" @click="go('')">Все</button>
      <button v-for="x in sec.sub" :key="x.id" type="button" :class="{ on: sub === x.id }" @click="go(x.id)">{{ x.n }}</button>
    </div>

    <div class="pz-tools">
      <button v-if="options.length || priced" type="button" class="pz-btn pz-btn--soft pz-btn--sm" :aria-expanded="open" @click="open = !open">Фильтры{{ active ? `, ${active}` : '' }}</button>
      <label class="pz-tools__sort"><span>Сначала</span>
        <select v-model="sort">
          <option value="">популярные</option>
          <option value="cheap">дешевле</option>
          <option value="rich">дороже</option>
          <option value="rate">с высокой оценкой</option>
          <option value="az">от А до Я</option>
          <option value="za">от Я до А</option>
        </select>
      </label>
      <div class="pz-tools__view" role="radiogroup" aria-label="Вид">
        <button type="button" role="radio" :aria-checked="view === 'grid'" :class="{ on: view === 'grid' }" @click="view = 'grid'">Плиткой</button>
        <button type="button" role="radio" :aria-checked="view === 'list'" :class="{ on: view === 'list' }" @click="view = 'list'">Списком</button>
      </div>
    </div>

    <form v-if="open" class="pz-panel pz-filter" @submit.prevent>
      <div v-if="priced" class="pz-field"><label for="pz-from">Цена, ₽</label>
        <span class="pz-filter__price"><input id="pz-from" v-model="f.from" inputmode="numeric" placeholder="от" /><input v-model="f.to" inputmode="numeric" placeholder="до" aria-label="Цена до" /></span>
      </div>
      <div v-for="o in options" :key="o.k" class="pz-field"><label :for="`pz-${o.k}`">{{ o.n }}</label>
        <select :id="`pz-${o.k}`" v-model="f[o.k]"><option value="">Любой вариант</option><option v-for="x in o.list" :key="x">{{ x }}</option></select>
      </div>
      <button v-if="active" type="button" class="pz-link" @click="reset">Сбросить фильтры</button>
    </form>

    <div v-if="list.length" :class="view === 'grid' ? 'pz-grid' : 'pz-rows'"><PzCard v-for="p in list.slice(0, shown)" :key="p.id" :p="p" :wide="view === 'list'" /></div>
    <p v-else class="pz-lead">По этим условиям ничего нет. <button type="button" class="pz-link" @click="reset">Сбросить фильтры</button></p>

    <div class="pz-more">
      <button v-if="list.length > shown" type="button" class="pz-btn pz-btn--soft" @click="shown += 24">Показать ещё {{ Math.min(24, list.length - shown) }}</button>
      <p v-if="total > base.length" class="pz-muted">В концепте {{ base.length }} из {{ total }} товаров раздела, остальные на <a :href="origLink" target="_blank" rel="noopener" class="pz-link">svoyapaseka.ru</a></p>
    </div>
  </div>
</template>

<style lang="scss">
.pz .pz-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 32px;
  a,
  button {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 20px;
    border: 1px solid var(--pz-line);
    border-radius: 999px;
    text-decoration: none;
    white-space: nowrap;
    &:hover,
    &.on {
      border-color: var(--pz-main);
      color: var(--pz-main);
    }
  }
}
.pz .pz-tools {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 32px;
}
.pz .pz-tools__sort {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--pz-muted);
  select {
    min-height: 44px;
    border: 0;
    background: none;
    color: var(--pz-ink);
  }
}
.pz .pz-tools__view {
  display: flex;
  gap: 18px;
  margin-left: auto;
  button {
    min-height: 44px;
    color: var(--pz-muted);
    &.on {
      color: var(--pz-main);
    }
  }
}
.pz .pz-filter {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px 24px;
  margin-bottom: 40px;
  > .pz-link {
    justify-self: start;
  }
}
.pz .pz-filter__price {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.pz .pz-rows {
  display: grid;
  gap: 24px;
}
.pz .pz-rows .pz-card--wide {
  grid-row: auto;
  grid-template-rows: none;
  padding-bottom: 0;
  grid-template-columns: 180px minmax(0, 1fr);
  gap: 32px;
  align-items: center;
  .pz-card__body {
    grid-row: auto;
    grid-template-rows: none;
    h3 {
      margin-top: 0;
    }
  }
  .pz-card__note {
    white-space: normal;
  }
  .pz-card__foot {
    justify-content: start;
    gap: 24px;
  }
  .pz-card__badge {
    left: 12px;
    top: 10px;
  }
}
.pz .pz-more {
  display: grid;
  justify-items: center;
  gap: 20px;
  margin-top: 56px;
  text-align: center;
}
@media (max-width: 768px) {
  .pz .pz-pills {
    flex-wrap: nowrap;
    margin: 0 -20px 20px;
    padding: 2px 20px;
    overflow-x: auto;
    scrollbar-width: none;
    > * {
      flex: none;
    }
  }
  .pz .pz-tools {
    gap: 12px;
  }
  .pz .pz-tools__view {
    display: none;
  }
  .pz .pz-tools__sort {
    margin-left: auto;
  }
  .pz .pz-filter {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
