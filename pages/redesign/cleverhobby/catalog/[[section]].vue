<script lang="ts" setup>
import { chAges, chAud, chFilter, chKits, chLabels, chPath, chSeason, chSeasons, chSection, chSections, chTotals, chTypes } from '~/utils/cleverhobby'
import { useChUi } from '~/composables/useCleverhobby'
import ChCard from '~/components/redesign/cleverhobby/ChCard.vue'
import ChIcon from '~/components/redesign/cleverhobby/ChIcon.vue'

const route = useRoute()
const router = useRouter()
const ui = useChUi()

const sec = computed(() => chSection(route.params.section as string))
if (route.params.section && !sec.value) throw createError({ statusCode: 404, statusMessage: 'Раздел не найден' })

const qs = (k: string) => (typeof route.query[k] === 'string' ? (route.query[k] as string) : undefined)
const f = computed(() => ({
  sec: sec.value?.slug,
  age: qs('age') ? Number(qs('age')) : undefined,
  type: qs('type'),
  aud: qs('aud'),
  lab: qs('lab'),
  season: qs('season'),
  series: qs('series'),
}))
const list = computed(() => chFilter(f.value))
// Серии раздела — как список «Серия …» под описанием техники у оригинала
const series = computed(() => (sec.value ? [...new Set(chFilter({ sec: sec.value.slug }).map((p) => p.series))] : []))

const setQ = (k: string, v?: string | number) => {
  const q = { ...route.query } as Record<string, string>
  if (v === undefined || q[k] === String(v)) delete q[k]
  else q[k] = String(v)
  router.replace({ query: q })
}
const reset = () => router.replace({ query: {} })
const active = computed(() => ['age', 'type', 'aud', 'lab', 'season', 'series'].filter((k) => qs(k)).length)

// «Наборы по возрастам >>» и «Наборы по виду изделия >>» оригинала раскрываются по клику
const openAge = ref(true)
const openType = ref(!!qs('type'))
// Описание техники: у оригинала свёрнуто под «Подробнее >>»
const more = ref(false)
watch(
  () => route.params.section,
  () => (more.value = false),
)

const title = computed(() => {
  if (sec.value) return sec.value.n
  const lab = chLabels.find((l) => l.v === f.value.lab)
  if (lab && active.value === 1) return lab.n
  const s = chSeason(f.value.season)
  if (s && active.value === 1) return s.n
  const a = chAud.find((x) => x.v === f.value.aud)
  if (a && active.value === 1) return `Наборы ${a.n.toLowerCase()}`
  const ag = chAges.find((x) => x.v === f.value.age)
  if (ag && active.value === 1) return `Наборы для детей ${ag.n}`
  const t = chTypes.find((x) => x.v === f.value.type)
  if (t && active.value === 1) return t.n
  return 'Каталог продукции'
})
// Реальное число на сайте для текущего среза (в концепте — выборка)
const total = computed(() => {
  if (active.value > 1) return null
  if (sec.value && !active.value) return sec.value.count
  if (active.value !== 1 || sec.value) return null
  if (f.value.lab) return chLabels.find((l) => l.v === f.value.lab)?.count
  if (f.value.aud) return chAud.find((l) => l.v === f.value.aud)?.count
  if (f.value.age) return chAges.find((l) => l.v === f.value.age)?.count
  if (f.value.type) return chTypes.find((l) => l.v === f.value.type)?.count
  if (f.value.season) return chSeason(f.value.season)?.total
  return null
})
useSeoMeta({ title: () => `${title.value} — Клевер | Концепт редизайна` })
</script>

<template>
  <div class="ch-wrap ch-page ch-cat">
    <nav class="ch-crumbs" aria-label="Навигация">
      <NuxtLink :to="chPath()">Главная</NuxtLink>
      <span><NuxtLink :to="chPath('/catalog')">Каталог продукции</NuxtLink></span>
      <span v-if="sec">{{ sec.n }}</span>
    </nav>

    <div class="ch-cat__layout">
      <aside class="ch-cat__side" :class="{ 'is-open': ui.filters.value }">
        <div class="ch-cat__sidetop">
          <b>Фильтры</b>
          <button type="button" class="ch-bar__icon" aria-label="Закрыть фильтры" @click="ui.filters.value = false"><ChIcon name="close" /></button>
        </div>

        <div class="ch-fgroup">
          <h3>Наборы по техникам</h3>
          <NuxtLink
            v-for="s in chSections"
            :key="s.slug"
            :to="{ path: chPath(`/catalog/${s.slug}`), query: { ...route.query, series: undefined } }"
            class="ch-fsec"
            :class="{ 'is-on': sec?.slug === s.slug }"
          >
            <i class="ch-clover" :style="{ color: s.color }" />
            <span>{{ s.n }}</span>
            <small>{{ s.count }}</small>
          </NuxtLink>
          <NuxtLink v-if="sec" :to="{ path: chPath('/catalog'), query: route.query }" class="ch-link ch-fgroup__all">Все техники</NuxtLink>
        </div>

        <div class="ch-fgroup">
          <button type="button" class="ch-fgroup__toggle" :aria-expanded="openAge" @click="openAge = !openAge">
            Наборы по возрастам <ChIcon name="down" />
          </button>
          <div v-show="openAge" class="ch-fgroup__pills">
            <button
              v-for="a in chAges"
              :key="a.v"
              type="button"
              class="ch-pill"
              :class="{ 'is-on': f.age === a.v }"
              :title="a.n"
              @click="setQ('age', a.v)"
            >
              {{ a.short }}
            </button>
          </div>
        </div>

        <div class="ch-fgroup">
          <button type="button" class="ch-fgroup__toggle" :aria-expanded="openType" @click="openType = !openType">
            Наборы по виду изделия <ChIcon name="down" />
          </button>
          <div v-show="openType" class="ch-fgroup__list">
            <button v-for="t in chTypes" :key="t.v" type="button" class="ch-fopt" :class="{ 'is-on': f.type === t.v }" @click="setQ('type', t.v)">
              {{ t.n }} <small>{{ t.count }}</small>
            </button>
          </div>
        </div>

        <div class="ch-fgroup">
          <h3>Для кого</h3>
          <div class="ch-fgroup__pills">
            <button v-for="a in chAud" :key="a.v" type="button" class="ch-pill" :class="{ 'is-on': f.aud === a.v }" @click="setQ('aud', a.v)">
              {{ a.n }}
            </button>
          </div>
        </div>

        <div class="ch-fgroup">
          <h3>Подборки</h3>
          <div class="ch-fgroup__list">
            <button v-for="l in chLabels" :key="l.v" type="button" class="ch-fopt" :class="{ 'is-on': f.lab === l.v }" @click="setQ('lab', l.v)">
              {{ l.n }} <small>{{ l.count }}</small>
            </button>
            <button v-for="s in chSeasons" :key="s.v" type="button" class="ch-fopt" :class="{ 'is-on': f.season === s.v }" @click="setQ('season', s.v)">
              {{ s.n }} <small>{{ s.total }}</small>
            </button>
          </div>
        </div>

        <div class="ch-cat__sidego">
          <button type="button" class="ch-btn ch-btn--main" @click="ui.filters.value = false">Показать {{ chKits(list.length) }}</button>
        </div>
      </aside>

      <div class="ch-cat__body">
        <h1>{{ title }}</h1>

        <div v-if="sec && sec.text.length" class="ch-cat__desc">
          <p>{{ sec.text[0] }}</p>
          <template v-if="more">
            <p v-for="(t, i) in sec.text.slice(1)" :key="i">{{ t }}</p>
          </template>
          <button v-if="sec.text.length > 1" type="button" class="ch-link" :aria-expanded="more" @click="more = !more">
            {{ more ? 'Свернуть' : 'Подробнее о технике' }}
          </button>
        </div>

        <div v-if="series.length > 1" class="ch-cat__series">
          <button type="button" class="ch-pill" :class="{ 'is-on': !f.series }" @click="setQ('series')">Все серии</button>
          <button v-for="s in series" :key="s" type="button" class="ch-pill" :class="{ 'is-on': f.series === s }" @click="setQ('series', s)">{{ s }}</button>
        </div>

        <div class="ch-cat__bar">
          <span class="ch-cat__count">
            В концепте {{ chKits(list.length) }}<template v-if="total"> из {{ total }} на сайте</template>
          </span>
          <button v-if="active" type="button" class="ch-link" @click="reset">Сбросить фильтры</button>
          <button type="button" class="ch-btn ch-btn--line ch-btn--sm ch-cat__fbtn" @click="ui.filters.value = true">
            <ChIcon name="filter" />Фильтры<template v-if="active"> ({{ active }})</template>
          </button>
        </div>

        <div v-if="list.length" class="ch-grid">
          <ChCard v-for="p in list" :key="p.id" :p="p" :sec="!sec" />
        </div>
        <div v-else class="ch-cat__empty">
          <p>В выборке концепта таких наборов нет, а на сайте их {{ chTotals.products }}. Снимите один из фильтров.</p>
          <button type="button" class="ch-btn ch-btn--line" @click="reset">Сбросить фильтры</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.ch .ch-cat {
  &__layout {
    display: grid;
    grid-template-columns: 280px minmax(0, 1fr);
    gap: 56px;
    align-items: start;
  }
  &__side {
    padding-right: 8px;
  }
  &__sidetop,
  &__sidego {
    display: none;
  }
  &__body h1 {
    font-size: 44px;
  }
  &__desc {
    margin-top: 16px;
    max-width: 760px;
    color: var(--ch-muted);
    p + p {
      margin-top: 10px;
    }
    .ch-link {
      margin-top: 10px;
    }
  }
  &__series {
    display: flex;
    gap: 8px;
    margin-top: 24px;
    overflow-x: auto;
    scrollbar-width: none;
    mask-image: linear-gradient(to right, #000 92%, transparent);
    padding-right: 40px;
    &::-webkit-scrollbar {
      display: none;
    }
  }
  &__bar {
    display: flex;
    align-items: center;
    gap: 20px;
    margin: 28px 0 28px;
  }
  &__count {
    color: var(--ch-muted);
  }
  &__fbtn {
    display: none;
    margin-left: auto;
  }
  &__empty {
    display: grid;
    justify-items: start;
    gap: 18px;
    padding: 48px;
    border-radius: var(--ch-panel);
    background: var(--ch-pale);
  }
}
.ch .ch-fgroup {
  padding: 20px 0;
  border-bottom: 1px solid var(--ch-line);
  &:first-of-type {
    padding-top: 0;
  }
  h3,
  &__toggle {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 12px;
  }
  &__toggle {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
    .ch-icon {
      transition: transform 0.2s;
    }
    &[aria-expanded='true'] .ch-icon {
      transform: rotate(180deg);
    }
  }
  &__pills {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  &__list {
    display: grid;
  }
  &__all {
    display: inline-block;
    margin-top: 10px;
    font-size: 14px;
  }
}
.ch .ch-fsec,
.ch .ch-fopt {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 6px 10px;
  margin: 0 0 4px;
  border: 0;
  border-radius: 10px;
  background: none;
  font-size: 15px;
  text-align: left;
  cursor: pointer;
  small {
    margin-left: auto;
    color: var(--ch-muted);
    font-size: 13px;
  }
  &:hover {
    color: var(--ch-berry);
  }
  &.is-on {
    background: var(--ch-pale);
    color: var(--ch-berry);
    font-weight: 600;
  }
}

@media (max-width: 989px) {
  .ch .ch-cat {
    &__layout {
      grid-template-columns: minmax(0, 1fr);
    }
    &__side {
      position: fixed;
      inset: 0 auto 0 0;
      z-index: 85;
      width: min(400px, 100%);
      max-height: none;
      padding: 16px 20px 100px;
      background: #fff;
      box-shadow: 0 0 0 100vmax rgba(16, 48, 30, 0.35);
      transform: translateX(-110%);
      visibility: hidden;
      transition:
        transform 0.25s,
        visibility 0.25s;
      &.is-open {
        transform: none;
        visibility: visible;
      }
    }
    &__sidetop {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;
      b {
        font-size: 20px;
      }
    }
    &__sidego {
      display: block;
      position: fixed;
      left: 0;
      bottom: 0;
      width: min(400px, 100%);
      padding: 14px 20px calc(14px + env(safe-area-inset-bottom));
      background: #fff;
      border-top: 1px solid var(--ch-line);
      .ch-btn {
        width: 100%;
      }
    }
    &__fbtn {
      display: inline-flex;
    }
  }
}
@media (max-width: 768px) {
  .ch .ch-cat {
    &__body h1 {
      font-size: 32px;
    }
    &__bar {
      flex-wrap: wrap;
      gap: 10px 16px;
      margin: 20px 0;
    }
    &__count {
      font-size: 14px;
    }
    &__empty {
      padding: 28px 20px;
    }
  }
}
</style>
