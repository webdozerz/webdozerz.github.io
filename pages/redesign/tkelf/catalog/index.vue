<script lang="ts" setup>
import { efFillers, efPath, efSections } from '~/utils/tkelf'
import { efKpb, efPledCols, efTowels } from '~/utils/tkelf.data'

useSeoMeta({ title: 'Каталог — Торговая Компания «Эльф» | Концепт редизайна' })

// Дерево каталога как аккордеон оригинала: раздел → коллекции
const tree = computed(() =>
  efSections.map((s) => {
    let items: { n: string; to: string }[] = []
    if (s.slug === 'postel') items = efKpb.map((c) => ({ n: c.n, to: `/collection/${c.slug}` }))
    else if (s.slug === 'pledy') items = ['Cotton Star', 'Eva Lotta', 'Luxury', ...efPledCols.map((c) => c.n)].map((n) => ({ n, to: '/catalog/pledy' }))
    else if (s.slug === 'polotenca') items = [{ n: `Гладкокрашеные, ${efTowels.length} позиций в выборке`, to: '/catalog/polotenca' }]
    else items = efFillers(s.slug).map((f) => ({ n: f.n, to: `/collection/${f.slug}` }))
    return { ...s, items }
  }),
)
</script>

<template>
  <div class="ef-wrap">
    <nav class="ef-crumbs" aria-label="Навигация">
      <NuxtLink :to="efPath()">Главная</NuxtLink><span>Каталог</span>
    </nav>
    <header class="ef-phead">
      <h1>Каталог</h1>
      <p>Постельные принадлежности «Эльф» для магазинов. Цены и условия — у менеджера вашего склада, остатки по складам — на каждом дизайне постельного белья.</p>
    </header>
    <div class="ef-tree">
      <section v-for="s in tree" :key="s.slug" class="ef-tree__sec">
        <NuxtLink :to="efPath(`/catalog/${s.slug}`)" class="ef-tree__head">
          <h2>{{ s.n }}</h2>
          <em>{{ s.label }}</em>
        </NuxtLink>
        <ul class="ef-tree__list">
          <li v-for="i in s.items" :key="i.n"><NuxtLink :to="efPath(i.to)">{{ i.n }}</NuxtLink></li>
        </ul>
      </section>
    </div>
  </div>
</template>

<style lang="scss">
.ef {
  .ef-tree {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
    &__sec {
      padding: 28px;
      border-radius: 24px;
      background: var(--ef-pale);
    }
    &__head {
      display: grid;
      gap: 4px;
      text-decoration: none;
      h2 {
        font-size: 26px;
      }
      em {
        font-style: normal;
        font-size: 14px;
        color: var(--ef-blue);
        font-weight: 500;
      }
      &:hover h2 {
        color: var(--ef-blue);
      }
    }
    ul.ef-tree__list {
      margin: 18px 0 0;
      padding: 0;
      list-style: none;
      columns: 1;
      li + li {
        margin-top: 2px;
      }
      a {
        display: block;
        padding: 4px 0;
        font-size: 15px;
        text-decoration: none;
        &:hover {
          color: var(--ef-blue);
        }
      }
    }
  }
  @media (max-width: 1199px) {
    .ef-tree {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  @media (max-width: 576px) {
    .ef-tree {
      grid-template-columns: minmax(0, 1fr);
      &__sec {
        padding: 24px;
      }
    }
  }
}
</style>
