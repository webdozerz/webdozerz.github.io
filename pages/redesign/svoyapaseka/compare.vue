<script lang="ts" setup>
import PzCard from '~/components/redesign/svoyapaseka/PzCard.vue'
import type { PzProduct } from '~/utils/svoyapaseka'

useSeoMeta({ title: 'Сравнение | Пасека Здоровья Букиных, концепт' })
const { cmp, toggleCmp } = usePz()
const list = computed(() => cmp.value.map((i) => pzProduct(i)!).filter(Boolean))
const ROWS: [string, (p: PzProduct) => string | undefined][] = [
  ['Вкус', (p) => p.taste], ['Аромат', (p) => p.aroma], ['Цвет', (p) => p.color], ['Консистенция', (p) => p.cons],
  ['Регион сбора', (p) => p.region], ['Год сбора', (p) => p.year], ['Срок годности', (p) => p.term],
  ['Оценка', (p) => (p.rn ? `${String(p.r).replace('.', ',')}, ${p.rn} ${pzPlural(p.rn, 'отзыв', 'отзыва', 'отзывов')}` : undefined)],
]
const rows = computed(() => ROWS.map(([n, f]) => ({ n, v: list.value.map(f) })).filter((r) => r.v.some(Boolean)))
</script>

<template>
  <div class="pz-wrap pz-page">
    <header class="pz-page__head">
      <h1 class="pz-h1">Сравнение</h1>
      <ClientOnly><p v-if="!list.length" class="pz-lead">Добавьте два-три сорта кнопкой «Сравнить» в карточке, и здесь встанут рядом их вкус, аромат и цена. <NuxtLink :to="pzPath('/catalog/med')" class="pz-link">Выбрать мёд</NuxtLink></p></ClientOnly>
    </header>
    <ClientOnly>
      <div v-if="list.length" class="pz-cmp" :style="{ '--n': list.length }">
        <table>
          <tbody>
            <tr><th /><td v-for="p in list" :key="p.id"><PzCard :p="p" /><button type="button" class="pz-link" @click="toggleCmp(p.id)">Убрать</button></td></tr>
            <tr v-for="r in rows" :key="r.n"><th>{{ r.n }}</th><td v-for="(x, i) in r.v" :key="i">{{ x ?? 'не указано' }}</td></tr>
          </tbody>
        </table>
      </div>
    </ClientOnly>
  </div>
</template>

<style lang="scss">
.pz .pz-cmp {
  overflow-x: auto;
  table {
    border-collapse: collapse;
  }
  th,
  td {
    min-width: 260px;
    max-width: 300px;
    padding: 12px 24px 12px 0;
    text-align: left;
    vertical-align: top;
    font-weight: 400;
  }
  th {
    min-width: 160px;
    color: var(--pz-muted);
  }
  .pz-card,
  .pz-card__body {
    grid-row: auto;
    grid-template-rows: none;
    padding-bottom: 0;
  }
  .pz-card__note {
    display: none;
  }
  td > .pz-link {
    min-height: 44px;
  }
}
@media (max-width: 768px) {
  .pz .pz-cmp {
    tr {
      display: grid;
      grid-template-columns: repeat(var(--n), minmax(168px, 1fr));
      gap: 0 14px;
    }
    th {
      grid-column: 1 / -1;
      min-width: 0;
      padding: 12px 0 0;
      font-size: 15px;
      &:empty {
        display: none;
      }
    }
    td {
      min-width: 0;
      padding: 2px 0 8px;
    }
  }
}
</style>
