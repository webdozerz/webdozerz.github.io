<script lang="ts" setup>
import { RL_LENT, RL_SALE, rlPath, rlSearch, rlSection, rlSections, rlSubNames } from '~/utils/magazinribi'
import { rlProducts } from '~/utils/magazinribi.data'
import RlCard from '~/components/redesign/magazinribi/RlCard.vue'
import RlIcon from '~/components/redesign/magazinribi/RlIcon.vue'

const route = useRoute()
const router = useRouter()
const slug = computed(() => String(route.params.section || ''))
const sec = computed(() => rlSection(slug.value))
const q = computed(() => String(route.query.q || '').trim())
const sub = computed(() => String(route.query.sub || ''))
const sort = computed(() => String(route.query.sort || ''))
const PER = 24
const page = computed(() => Math.max(1, Number(route.query.page) || 1))

const title = computed(() => {
  if (q.value) return `Поиск: «${q.value}»`
  if (slug.value === RL_SALE.slug) return RL_SALE.n
  if (slug.value === RL_LENT.slug) return RL_LENT.n
  if (sub.value) return sub.value
  return sec.value?.n ?? 'Каталог'
})
useSeoMeta({ title: () => `${title.value} — Рыбная Лавка | Концепт редизайна` })

// Подраздел может быть и видом рыбы третьего уровня: товар подходит, если его раздел — сам подраздел или вложенный в него
const subSet = computed(() => {
  if (!sub.value || !sec.value) return null
  const walk = (list: typeof sec.value.subs): string[] | null => {
    for (const s of list) {
      if (s.n === sub.value) return rlSubNames(s)
      const k = s.kids ? walk(s.kids) : null
      if (k) return k
    }
    return null
  }
  return new Set(walk(sec.value.subs) ?? [sub.value])
})
const base = computed(() => {
  if (q.value) return rlSearch(q.value)
  if (slug.value === RL_SALE.slug) return rlProducts.filter((p) => p.sale)
  if (slug.value === RL_LENT.slug) return rlProducts.filter((p) => p.lent)
  if (sec.value) {
    const all = rlProducts.filter((p) => p.sec === sec.value!.slug)
    // «Замороженная» у оригинала показывает всю рыбу
    if (sub.value === 'Замороженная') return all
    return subSet.value ? all.filter((p) => subSet.value!.has(p.sub)) : all
  }
  return rlProducts
})
const list = computed(() => {
  const l = [...base.value]
  if (sort.value === 'cheap') l.sort((a, b) => a.price - b.price)
  if (sort.value === 'dear') l.sort((a, b) => b.price - a.price)
  return l
})
const pages = computed(() => Math.max(1, Math.ceil(list.value.length / PER)))
const shown = computed(() => list.value.slice((page.value - 1) * PER, page.value * PER))

// Сколько товаров в разделе на сайте — чтобы честно показать выборку концепта
const siteCount = computed(() => {
  if (q.value) return 0
  if (slug.value === RL_SALE.slug) return RL_SALE.count
  if (slug.value === RL_LENT.slug) return RL_LENT.count
  if (sec.value && sub.value) {
    const find = (list: typeof sec.value.subs): number => {
      for (const s of list) {
        if (s.n === sub.value) return s.count
        const k = s.kids ? find(s.kids) : 0
        if (k) return k
      }
      return 0
    }
    return find(sec.value.subs)
  }
  return sec.value?.count ?? 193
})
// Чипы подразделов: второй уровень, у «Рыбы» — ещё виды
const chips = computed(() => {
  if (!sec.value) return []
  const out = sec.value.subs.map((s) => ({ n: s.n, count: s.count }))
  const frozen = sec.value.subs.find((s) => s.n === 'Замороженная')
  if (frozen?.kids) out.push(...frozen.kids.map((k) => ({ n: k.n, count: k.count })))
  return out
})
const setQuery = (patch: Record<string, string | undefined>) => {
  const query: Record<string, string> = { ...(route.query as Record<string, string>), ...patch } as Record<string, string>
  for (const k of Object.keys(query)) if (!query[k]) delete query[k]
  if (!('page' in patch)) delete query.page
  router.push({ path: route.path, query })
}
const open = ref<string | null>(slug.value || null)
watch(slug, (v) => (open.value = v || null))
</script>

<template>
  <div class="rl-wrap rl-cat">
    <nav class="rl-crumbs" aria-label="Хлебные крошки">
      <NuxtLink :to="rlPath()">Главная</NuxtLink><span>›</span>
      <template v-if="sec || slug">
        <NuxtLink :to="rlPath('/catalog')">Каталог</NuxtLink><span>›</span>
        <template v-if="sub && sec">
          <NuxtLink :to="rlPath(`/catalog/${sec.slug}`)">{{ sec.n }}</NuxtLink><span>›</span>
        </template>
      </template>
      <span aria-current="page">{{ title }}</span>
    </nav>

    <div class="rl-cat__layout">
      <aside class="rl-side" aria-label="Каталог">
        <NuxtLink :to="rlPath(`/catalog/${RL_SALE.slug}`)" class="rl-flag rl-flag--sale" :class="{ on: slug === RL_SALE.slug }"><RlIcon name="percent" />{{ RL_SALE.n }}<em>{{ RL_SALE.count }}</em></NuxtLink>
        <NuxtLink :to="rlPath(`/catalog/${RL_LENT.slug}`)" class="rl-flag rl-flag--lent" :class="{ on: slug === RL_LENT.slug }"><RlIcon name="leaf" />{{ RL_LENT.n }}<em>{{ RL_LENT.count }}</em></NuxtLink>
        <div v-for="s in rlSections" :key="s.slug" class="rl-side__group">
          <div class="rl-side__row" :class="{ on: slug === s.slug && !sub }">
            <NuxtLink :to="rlPath(`/catalog/${s.slug}`)">{{ s.n }}</NuxtLink>
            <button type="button" :aria-expanded="open === s.slug" :aria-label="`Подкатегории: ${s.n}`" @click="open = open === s.slug ? null : s.slug">
              <RlIcon name="down" />
            </button>
          </div>
          <div v-if="open === s.slug" class="rl-side__subs">
            <NuxtLink
              v-for="x in s.subs"
              :key="x.n"
              :to="{ path: rlPath(`/catalog/${s.slug}`), query: { sub: x.n } }"
              :class="{ on: slug === s.slug && sub === x.n }"
            >
              {{ x.n }}
            </NuxtLink>
          </div>
        </div>
      </aside>

      <section class="rl-cat__main">
        <h1 class="rl-title">{{ title }}</h1>
        <p class="rl-cat__count">
          <template v-if="q">Найдено товаров: {{ list.length }}</template>
          <template v-else>
            В концепте {{ list.length }} из {{ siteCount }}, цены как на сайте магазина
          </template>
        </p>

        <div v-if="chips.length" class="rl-chips" role="list">
          <NuxtLink :to="rlPath(`/catalog/${sec!.slug}`)" class="rl-chip" :class="{ on: !sub }" role="listitem">Все</NuxtLink>
          <NuxtLink
            v-for="c in chips"
            :key="c.n"
            :to="{ path: rlPath(`/catalog/${sec!.slug}`), query: { sub: c.n } }"
            class="rl-chip"
            :class="{ on: sub === c.n }"
            role="listitem"
          >
            {{ c.n }} <span>{{ c.count }}</span>
          </NuxtLink>
        </div>

        <div class="rl-cat__tools">
          <label class="rl-field rl-cat__sort">
            <span class="rl-sr">Сортировка</span>
            <select :value="sort" @change="setQuery({ sort: ($event.target as HTMLSelectElement).value || undefined })">
              <option value="">По порядку</option>
              <option value="cheap">Сначала дешевле</option>
              <option value="dear">Сначала дороже</option>
            </select>
          </label>
        </div>

        <div v-if="shown.length" class="rl-grid rl-cat__grid">
          <RlCard v-for="p in shown" :key="p.id" :p="p" />
        </div>
        <div v-else class="rl-empty">
          <b>Товаров пока нет</b>
          <p v-if="siteCount">На сайте в этом разделе {{ siteCount }} товаров, в выборку концепта они не попали.</p>
          <p v-else>Попробуйте другое слово: «треска», «креветка», «икра».</p>
          <NuxtLink :to="rlPath('/catalog')" class="rl-btn rl-btn--main">Открыть каталог</NuxtLink>
        </div>

        <nav v-if="pages > 1" class="rl-pager" aria-label="Страницы">
          <button v-for="i in pages" :key="i" type="button" :class="{ on: i === page }" :aria-current="i === page ? 'page' : undefined" @click="setQuery({ page: i > 1 ? String(i) : undefined })">
            {{ i }}
          </button>
        </nav>
      </section>
    </div>
  </div>
</template>

<style lang="scss">
.rl {
  .rl-sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
  }
  .rl-cat {
    &__layout {
      display: grid;
      grid-template-columns: 260px minmax(0, 1fr);
      gap: 32px;
      margin-top: 16px;
    }
    &__count {
      margin-top: 6px;
      color: var(--rl-muted);
      font-size: 14px;
      span {
        color: #8a90ad;
      }
    }
    &__tools {
      display: flex;
      justify-content: flex-end;
      margin: 16px 0 14px;
    }
    &__sort {
      width: 220px;
    }
  }
  .rl-side {
    position: sticky;
    top: 96px;
    align-self: start;
    display: grid;
    gap: 6px;
    max-height: calc(100vh - 110px);
    overflow-y: auto;
    padding-right: 4px;
    .rl-flag {
      width: 100%;
    }
    .rl-flag--lent {
      margin-bottom: 8px;
    }
    &__group {
      border-bottom: 1px solid var(--rl-line);
    }
    &__row {
      display: flex;
      align-items: center;
      a {
        flex: 1;
        padding: 10px 4px;
        font-weight: 500;
        text-decoration: none;
        &:hover {
          color: var(--rl-navy);
        }
      }
      button {
        display: grid;
        place-items: center;
        width: 36px;
        height: 36px;
        border: 0;
        border-radius: 12px;
        background: none;
        color: var(--rl-muted);
        cursor: pointer;
        &[aria-expanded='true'] .rl-icon {
          transform: rotate(180deg);
        }
        .rl-icon {
          width: 18px;
          height: 18px;
        }
      }
      &.on a {
        color: var(--rl-navy);
        font-weight: 600;
      }
    }
    &__subs {
      display: grid;
      gap: 2px;
      padding: 0 0 10px 10px;
      a {
        padding: 4px 8px;
        border-radius: 12px;
        font-size: 14px;
        text-decoration: none;
        &:hover,
        &.on {
          background: var(--rl-ice);
          color: var(--rl-navy);
        }
      }
    }
  }
  .rl-chips {
    display: flex;
    gap: 8px;
    margin-top: 20px;
    padding-right: 48px;
    overflow-x: auto;
    mask-image: linear-gradient(to right, #000 calc(100% - 64px), transparent);
    padding-bottom: 6px;
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
  }
  .rl-chip {
    flex: none;
    padding: 7px 12px;
    border-radius: 12px;
    background: var(--rl-ice);
    font-size: 14px;
    text-decoration: none;
    white-space: nowrap;
    span {
      color: var(--rl-muted);
      font-size: 12.5px;
    }
    &:hover {
      color: var(--rl-navy);
    }
    &.on {
      background: var(--rl-navy);
      color: #fff;
      span {
        color: #c8cdf0;
      }
    }
  }
  .rl-pager {
    display: flex;
    gap: 6px;
    justify-content: center;
    margin-top: 28px;
    button {
      min-width: 42px;
      height: 42px;
      border: 1px solid var(--rl-line);
      border-radius: 12px;
      background: #fff;
      font-weight: 500;
      cursor: pointer;
      &.on {
        background: var(--rl-navy);
        border-color: var(--rl-navy);
        color: #fff;
      }
    }
  }
  @media (max-width: 1199px) {
    .rl-cat__layout {
      grid-template-columns: 220px minmax(0, 1fr);
      gap: 24px;
    }
  }
  @media (max-width: 989px) {
    .rl-cat__layout {
      grid-template-columns: minmax(0, 1fr);
    }
    .rl-side {
      display: none;
    }
  }
  @media (max-width: 576px) {
    .rl-cat__tools {
      justify-content: stretch;
    }
    .rl-cat__sort {
      width: 100%;
    }
  }
}
</style>
