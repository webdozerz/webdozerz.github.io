<script lang="ts" setup>
import { mgGoods, mgPath, mgSections, mgSection, mgSub } from '~/utils/mbgreen'
import { mgProducts, type MgProduct } from '~/utils/mbgreen.data'
import MgCard from '~/components/redesign/mbgreen/MgCard.vue'
import MgIcon from '~/components/redesign/mbgreen/MgIcon.vue'

const route = useRoute()
const router = useRouter()
const slug = computed(() => String(route.params.section || ''))
const sub = computed(() => mgSub(slug.value))
const sec = computed(() => (sub.value ? mgSections[0] : mgSection(slug.value)))
if (slug.value && !sec.value) throw createError({ statusCode: 404, statusMessage: 'Раздел не найден' })

const subTitles: Record<string, string> = {
  'dvuhyarusnye-krovati': 'Двухъярусные кровати',
  'trehyarusnye-krovati': 'Трёхъярусные кровати',
  'odnoyarusnye-krovati': 'Одноярусные кровати',
  'krovati-dlya-hostelov': 'Кровати для хостелов',
  'detskie-krovati': 'Детские кровати',
  'podrostkovie-krovati': 'Подростковые кровати',
  'krovati-cherdaki': 'Кровати-чердаки',
  'krovati-s-baldahinom': 'Кровати с балдахином',
  'krovati-s-karkasom-dlya-shtor': 'Кровати с каркасом для штор',
  'podkrovatnye-yashchiki': 'Подкроватные ящики',
}
const title = computed(() => (sub.value ? subTitles[sub.value.slug] : (sec.value?.n ?? 'Каталог')))
const total = computed(() => sub.value?.count ?? sec.value?.count ?? 405)
useSeoMeta({ title: () => `${title.value} — Green Mebel | Концепт редизайна` })

const base = computed<MgProduct[]>(() =>
  !sec.value ? mgProducts : sub.value ? mgProducts.filter((p) => p.subs.includes(sub.value!.slug)) : mgProducts.filter((p) => p.sec === sec.value!.slug),
)

// Фильтр как у их filterpro: наличие, цена, ярусы, размер спального места, ящик, ниша
const f = reactive({ stock: false, min: '', max: '', tiers: [] as number[], sizes: [] as string[], drawer: false, niche: false })
const sort = ref('default')
const per = ref(12)
const view = ref<'grid' | 'list'>('grid')
const page = ref(1)
const sheet = ref(false)

const isBeds = computed(() => sec.value?.slug === 'krovati')
const sizeOpts = computed(() => {
  const m = new Map<string, number>()
  for (const p of base.value) if (p.size && p.size.split('×').length === 2) m.set(p.size, (m.get(p.size) ?? 0) + 1)
  return [...m.entries()].sort((a, b) => {
    const [aw, al] = a[0].split('×').map(Number)
    const [bw, bl] = b[0].split('×').map(Number)
    return aw - bw || al - bl
  })
})
const tierOpts = computed(() => [1, 2, 3].map((t) => [t, base.value.filter((p) => p.tiers === t).length] as const).filter(([, n]) => n))

const list = computed(() => {
  const min = Number(f.min) || 0
  const max = Number(f.max) || Infinity
  let r = base.value.filter(
    (p) =>
      p.price >= min &&
      p.price <= max &&
      (!f.tiers.length || f.tiers.includes(p.tiers)) &&
      (!f.sizes.length || f.sizes.includes(p.size)) &&
      (!f.drawer || p.drawer) &&
      (!f.niche || p.niche),
  )
  if (sort.value === 'name') r = [...r].sort((a, b) => a.n.localeCompare(b.n, 'ru'))
  if (sort.value === 'cheap') r = [...r].sort((a, b) => a.price - b.price)
  if (sort.value === 'dear') r = [...r].sort((a, b) => b.price - a.price)
  if (sort.value === 'rating') r = [...r].sort((a, b) => b.rev - a.rev)
  if (sort.value === 'model') r = [...r].sort((a, b) => a.m.localeCompare(b.m, 'ru') || a.price - b.price)
  return r
})
const pages = computed(() => Math.max(1, Math.ceil(list.value.length / per.value)))
const shown = computed(() => list.value.slice((page.value - 1) * per.value, page.value * per.value))
const active = computed(() => f.stock || !!f.min || !!f.max || f.tiers.length + f.sizes.length > 0 || f.drawer || f.niche)
const reset = () => {
  Object.assign(f, { stock: false, min: '', max: '', tiers: [], sizes: [], drawer: false, niche: false })
}
const toggle = <T,>(arr: T[], v: T) => {
  const i = arr.indexOf(v)
  if (i >= 0) arr.splice(i, 1)
  else arr.push(v)
}
const goPage = (n: number) => {
  page.value = n
  if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
}
watch([() => ({ ...f, tiers: [...f.tiers], sizes: [...f.sizes] }), sort, per, slug], () => (page.value = 1), { deep: true })
watch(
  () => route.query.size,
  (s) => {
    if (typeof s === 'string' && sizeOpts.value.some(([v]) => v === s)) f.sizes = [s]
  },
  { immediate: true },
)
onMounted(() => {
  if (route.query.view === 'list') view.value = 'list'
})
watch(view, (v) => router.replace({ query: { ...route.query, view: v === 'list' ? 'list' : undefined } }))
</script>

<template>
  <div class="mg-page mg-wrap">
    <nav class="mg-crumbs" aria-label="Навигация">
      <NuxtLink :to="mgPath()">Главная</NuxtLink>
      <span v-if="sub"><NuxtLink :to="mgPath('/catalog/krovati')">Кровати</NuxtLink></span>
      <span>{{ title }}</span>
    </nav>
    <div class="mg-page__head mg-cat__head">
      <h1>{{ title }}</h1>
      <p>{{ mgGoods(total) }} в каталоге. В концепте показана выборка: {{ base.length }}.</p>
    </div>

    <div v-if="isBeds" class="mg-chips mg-chips--scroll mg-cat__subs">
      <NuxtLink :to="mgPath('/catalog/krovati')" class="mg-chip" :class="{ 'is-on': !sub }">Все кровати<small>235</small></NuxtLink>
      <NuxtLink v-for="s in mgSections[0].subs" :key="s.slug" :to="mgPath(`/catalog/${s.slug}`)" class="mg-chip" :class="{ 'is-on': sub?.slug === s.slug }">
        {{ s.n }}<small>{{ s.count }}</small>
      </NuxtLink>
    </div>

    <div class="mg-cat">
      <aside class="mg-filter" :class="{ 'is-open': sheet }">
        <div class="mg-filter__top">
          <b>Фильтры</b>
          <button type="button" aria-label="Закрыть фильтры" @click="sheet = false"><MgIcon name="close" /></button>
        </div>
        <label class="mg-check"><input v-model="f.stock" type="checkbox" /> <span>В наличии</span></label>
        <fieldset>
          <legend>Цена, ₽</legend>
          <div class="mg-filter__price">
            <input v-model="f.min" inputmode="numeric" placeholder="от" aria-label="Цена от" />
            <input v-model="f.max" inputmode="numeric" placeholder="до" aria-label="Цена до" />
          </div>
        </fieldset>
        <fieldset v-if="tierOpts.length">
          <legend>Количество ярусов</legend>
          <label v-for="[t, n] in tierOpts" :key="t" class="mg-check">
            <input type="checkbox" :checked="f.tiers.includes(t)" @change="toggle(f.tiers, t)" />
            <span>{{ t === 1 ? 'Одноярусные' : t === 2 ? 'Двухъярусные' : 'Трёхъярусные' }} <small>{{ n }}</small></span>
          </label>
        </fieldset>
        <fieldset v-if="sizeOpts.length > 1">
          <legend>Размер спального места, см</legend>
          <div class="mg-filter__sizes">
            <button v-for="[s, n] in sizeOpts" :key="s" type="button" class="mg-chip" :class="{ 'is-on': f.sizes.includes(s) }" :title="mgGoods(n)" @click="toggle(f.sizes, s)">
              {{ s }}
            </button>
          </div>
        </fieldset>
        <fieldset v-if="isBeds">
          <legend>Хранение</legend>
          <label class="mg-check"><input v-model="f.drawer" type="checkbox" /> <span>Выдвижной ящик</span></label>
          <label class="mg-check"><input v-model="f.niche" type="checkbox" /> <span>Ниша для белья</span></label>
        </fieldset>
        <div class="mg-filter__btns">
          <button type="button" class="mg-btn mg-btn--main mg-filter__show" @click="sheet = false">Показать {{ list.length }}</button>
          <button v-if="active" type="button" class="mg-btn mg-btn--line" @click="reset">Очистить</button>
        </div>
      </aside>

      <div class="mg-cat__main">
        <div class="mg-tools">
          <button type="button" class="mg-btn mg-btn--line mg-tools__filter" @click="sheet = true">
            <MgIcon name="filter" /> Фильтры<template v-if="active"> · {{ list.length }}</template>
          </button>
          <label class="mg-tools__sel">
            <span>Сортировка</span>
            <select v-model="sort" aria-label="Сортировка">
              <option value="default">По умолчанию</option>
              <option value="name">По названию</option>
              <option value="cheap">Сначала дешевле</option>
              <option value="dear">Сначала дороже</option>
              <option value="rating">По рейтингу</option>
              <option value="model">По модели</option>
            </select>
          </label>
          <label class="mg-tools__sel mg-tools__per">
            <span>Показывать</span>
            <select v-model.number="per" aria-label="Товаров на странице">
              <option :value="12">по 12</option>
              <option :value="24">по 24</option>
              <option :value="48">по 48</option>
              <option :value="300">все</option>
            </select>
          </label>
          <div class="mg-tools__view" role="group" aria-label="Вид">
            <button type="button" :class="{ 'is-on': view === 'grid' }" aria-label="Сеткой" @click="view = 'grid'"><MgIcon name="tiles" /></button>
            <button type="button" :class="{ 'is-on': view === 'list' }" aria-label="Списком" @click="view = 'list'"><MgIcon name="list" /></button>
          </div>
        </div>

        <div v-if="shown.length" :class="view === 'grid' ? 'mg-grid mg-cat__grid' : 'mg-cat__list'">
          <MgCard v-for="p in shown" :key="p.id" :p="p" :row="view === 'list'" />
        </div>
        <div v-else class="mg-empty">
          <h2>Ничего не нашлось</h2>
          <p>Попробуйте убрать часть фильтров.</p>
          <button type="button" class="mg-btn mg-btn--main" @click="reset">Очистить фильтры</button>
        </div>
        <div v-if="pages > 1" class="mg-pager">
          <button v-for="n in pages" :key="n" type="button" :class="{ 'is-on': n === page }" :aria-current="n === page ? 'page' : undefined" @click="goPage(n)">{{ n }}</button>
        </div>
        <p v-if="isBeds" class="mg-cat__note">
          Все кровати — из массива архангельской сосны. Каждый размер спального места — отдельная позиция с собственной ценой.
        </p>
      </div>
    </div>
    <div v-if="sheet" class="mg-filter__shade" @click="sheet = false" />
  </div>
</template>

<style lang="scss">
.mg {
  .mg-cat__head {
    margin-bottom: 20px;
  }
  .mg-cat__subs {
    margin-bottom: 32px;
  }
  .mg-cat {
    display: grid;
    grid-template-columns: 264px minmax(0, 1fr);
    gap: 40px;
    align-items: start;
    &__main {
      min-width: 0;
    }
    &__list {
      display: grid;
      gap: 20px;
      .mg-card {
        border-bottom: 1px solid var(--mg-line);
        padding-bottom: 20px;
      }
    }
    &__note {
      margin-top: 40px;
      color: var(--mg-muted);
      font-size: 14px;
    }
    &__grid {
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    }
  }
  .mg-filter {
    position: sticky;
    top: calc(96px + 16px);
    display: grid;
    gap: 22px;
    background: var(--mg-pale);
    border-radius: var(--mg-r);
    padding: 24px;
    &__top {
      display: none;
    }
    fieldset {
      border: 0;
      padding: 0;
      margin: 0;
      display: grid;
      gap: 10px;
      min-width: 0;
    }
    legend {
      font-weight: 600;
      font-size: 15px;
      margin-bottom: 10px;
      padding: 0;
    }
    .mg-check small {
      color: var(--mg-muted);
      margin-left: 4px;
    }
    &__price {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      input {
        width: 100%;
        min-width: 0;
        height: 44px;
        border: 1px solid var(--mg-line);
        border-radius: var(--mg-s);
        padding: 0 12px;
        background: #fff;
      }
    }
    &__sizes {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      .mg-chip {
        padding: 6px 10px;
        font-size: 13px;
      }
    }
    &__btns {
      display: grid;
      gap: 8px;
    }
    &__show {
      display: none;
    }
    &__shade {
      display: none;
    }
  }
  .mg-tools {
    display: flex;
    align-items: center;
    gap: 12px 20px;
    margin-bottom: 24px;
    flex-wrap: wrap;
    &__filter {
      display: none;
    }
    &__sel {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      color: var(--mg-muted);
      select {
        appearance: none;
        border: 1px solid var(--mg-line);
        border-radius: 999px;
        height: 42px;
        padding: 0 38px 0 16px;
        background: #fff
          url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2314261c' stroke-width='1.8' stroke-linecap='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")
          no-repeat right 14px center / 16px;
        color: var(--mg-ink);
        font-size: 14px;
        cursor: pointer;
      }
    }
    &__view {
      margin-left: auto;
      display: flex;
      gap: 4px;
      button {
        width: 42px;
        height: 42px;
        border-radius: 50%;
        border: 0;
        background: none;
        display: grid;
        place-items: center;
        cursor: pointer;
        color: var(--mg-muted);
        &.is-on {
          background: var(--mg-pale);
          color: var(--mg-green);
        }
      }
    }
  }

  @media (max-width: 989px) {
    .mg-cat {
      grid-template-columns: minmax(0, 1fr);
    }
    .mg-filter {
      position: fixed;
      top: auto;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 72;
      max-height: 86vh;
      overflow-y: auto;
      border-radius: 24px 24px 0 0;
      background: #fff;
      transform: translateY(105%);
      transition: transform 0.25s;
      padding: 20px 20px calc(20px + env(safe-area-inset-bottom));
      &.is-open {
        transform: none;
      }
      &__top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        b {
          font-size: 20px;
          font-weight: 600;
        }
        button {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 0;
          background: var(--mg-pale);
          display: grid;
          place-items: center;
          cursor: pointer;
        }
      }
      &__show {
        display: inline-flex;
      }
      &__shade {
        display: block;
        position: fixed;
        inset: 0;
        z-index: 71;
        background: rgb(10 20 14 / 40%);
      }
    }
    .mg-tools__filter {
      display: inline-flex;
    }
  }
  @media (max-width: 576px) {
    .mg-tools {
      gap: 10px;
      &__sel span,
      &__view,
      &__per {
        display: none;
      }
      &__sel {
        flex: 1;
        min-width: 0;
        select {
          width: 100%;
        }
      }
      &__filter {
        flex: 1;
      }
    }
    .mg-cat__grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
}
</style>
