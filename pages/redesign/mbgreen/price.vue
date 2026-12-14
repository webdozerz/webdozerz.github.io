<script lang="ts" setup>
// Прайс-лист: у оригинала страница без цен («звоните»), здесь — таблица из каталога: модель, размеры, цена от и до
import { mgContacts, mgPath, mgRub, mgSections, mgTel } from '~/utils/mbgreen'
import { mgProducts } from '~/utils/mbgreen.data'
import { useMgUi } from '~/composables/useMbgreen'

useSeoMeta({ title: 'Прайс-лист: цены на мебель оптом и в розницу — Green Mebel | Концепт редизайна' })
const ui = useMgUi()
const groups = mgSections.map((s) => {
  const models = new Map<string, typeof mgProducts>()
  for (const p of mgProducts.filter((x) => x.sec === s.slug)) models.set(p.m, [...(models.get(p.m) ?? []), p])
  return {
    s,
    rows: [...models.values()].map((ps) => {
      const prices = ps.map((p) => p.price)
      const min = Math.min(...prices)
      const max = Math.max(...prices)
      return { id: ps[0].id, m: ps[0].m, sizes: ps.filter((p) => p.size).length, min, max }
    }),
  }
})
const cur = ref(mgSections[0].slug)
const group = computed(() => groups.find((g) => g.s.slug === cur.value)!)
</script>

<template>
  <div class="mg-page mg-wrap">
    <nav class="mg-crumbs" aria-label="Навигация">
      <NuxtLink :to="mgPath()">Главная</NuxtLink>
      <span>Прайс-лист</span>
    </nav>
    <div class="mg-page__head">
      <h1>Цены на мебель оптом и в розницу</h1>
      <p>
        Оптовая стоимость зависит от количества. Звоните <a :href="mgTel(mgContacts.phones[1])" class="mg-link">{{ mgContacts.phones[1] }}</a>, чтобы получить
        условия для оптовой покупки. Ниже — розничные цены по моделям.
      </p>
    </div>
    <div class="mg-chips mg-chips--scroll mg-price__tabs" role="tablist">
      <button v-for="g in groups" :key="g.s.slug" type="button" role="tab" class="mg-chip" :aria-selected="cur === g.s.slug" :class="{ 'is-on': cur === g.s.slug }" @click="cur = g.s.slug">
        {{ g.s.short }}
      </button>
    </div>
    <table class="mg-price">
      <thead>
        <tr>
          <th>Модель</th>
          <th>Размеров</th>
          <th>Цена, ₽</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="r in group.rows" :key="r.m">
          <td><NuxtLink :to="mgPath(`/product/${r.id}`)">{{ r.m }}</NuxtLink></td>
          <td>{{ r.sizes || '—' }}</td>
          <td>{{ r.min === r.max ? mgRub(r.min) : `${mgRub(r.min)} – ${mgRub(r.max)}` }}</td>
        </tr>
      </tbody>
    </table>
    <div class="mg-price__foot">
      <p>В концепте — модели из выборки, всего в разделе «{{ group.s.n }}» {{ group.s.count }} товаров.</p>
      <button type="button" class="mg-btn mg-btn--main" @click="ui.call.value = 'sale'">Запросить оптовые цены</button>
    </div>
  </div>
</template>

<style lang="scss">
.mg {
  .mg-price {
    width: 100%;
    border-collapse: collapse;
    max-width: 960px;
    &__tabs {
      margin-bottom: 24px;
    }
    th,
    td {
      text-align: left;
      padding: 14px 12px;
      border-bottom: 1px solid var(--mg-line);
      font-size: 15px;
    }
    th {
      color: var(--mg-muted);
      font-weight: 400;
      font-size: 13px;
    }
    td:last-child,
    th:last-child {
      text-align: right;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    td:last-child {
      font-weight: 600;
    }
    td:nth-child(2),
    th:nth-child(2) {
      width: 120px;
      color: var(--mg-muted);
    }
    a:hover {
      color: var(--mg-green);
    }
    &__foot {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px 24px;
      flex-wrap: wrap;
      max-width: 960px;
      margin-top: 28px;
      p {
        color: var(--mg-muted);
        font-size: 14px;
      }
    }
  }
  @media (max-width: 576px) {
    .mg-price {
      td:nth-child(2),
      th:nth-child(2) {
        display: none;
      }
      td,
      th {
        padding: 12px 6px;
      }
      td:last-child {
        white-space: normal;
      }
    }
  }
}
</style>
