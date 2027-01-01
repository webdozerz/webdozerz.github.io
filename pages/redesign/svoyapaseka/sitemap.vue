<script lang="ts" setup>
useSeoMeta({ title: 'Карта сайта | Пасека Здоровья Букиных, концепт' })
const more = [{ n: 'Корзина', to: '/cart' }, { n: 'Личный кабинет', to: '/account' }, { n: 'Список желаний', to: '/favorites' }, { n: 'Сравнение', to: '/compare' }, { n: 'Поиск', to: '/search' }]
</script>

<template>
  <div class="pz-wrap pz-page">
    <header class="pz-page__head"><h1 class="pz-h1">Карта сайта</h1></header>
    <div class="pz-map">
      <div v-for="c in pzSections" :key="c.id">
        <h2 class="pz-h4"><NuxtLink :to="pzPath(`/catalog/${c.id}`)">{{ c.n }}</NuxtLink></h2>
        <ul><li v-for="p in pzAll.filter((x) => x.c === c.id)" :key="p.id"><NuxtLink :to="pzPath(`/product/${p.id}`)">{{ p.n }}</NuxtLink></li></ul>
      </div>
      <div><h2 class="pz-h4">Страницы</h2><ul><li v-for="m in [...pzMenu, ...pzFoot, ...more]" :key="m.to"><NuxtLink :to="pzPath(m.to)">{{ m.n }}</NuxtLink></li></ul></div>
    </div>
  </div>
</template>

<style lang="scss">
.pz .pz-map {
  columns: 3;
  column-gap: 48px;
  > div {
    margin-bottom: 40px;
  }
  h2 {
    break-after: avoid;
  }
  a {
    display: block;
    padding: 5px 0;
    text-decoration: none;
    &:hover {
      color: var(--pz-main);
    }
  }
}
@media (max-width: 989px) {
  .pz .pz-map {
    columns: 2;
  }
}
@media (max-width: 768px) {
  .pz .pz-map {
    columns: 1;
    a {
      padding: 10px 0;
    }
  }
}
</style>
