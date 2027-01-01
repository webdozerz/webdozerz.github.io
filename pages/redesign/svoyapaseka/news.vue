<script lang="ts" setup>
useSeoMeta({ title: 'Новости | Пасека Здоровья Букиных, концепт' })
</script>

<template>
  <div class="pz-wrap pz-page">
    <header class="pz-page__head"><h1 class="pz-h1">Новости</h1></header>
    <div class="pz-news">
      <article v-for="n in pzNews" :key="n.date">
        <p class="pz-muted">{{ n.date }}</p>
        <div><h2 class="pz-h3">{{ n.n }}</h2><p>{{ n.text }}</p><NuxtLink v-if="n.to" :to="pzPath(n.to)" class="pz-link">Посмотреть в каталоге</NuxtLink></div>
      </article>
    </div>
  </div>
</template>

<style lang="scss">
.pz .pz-news {
  display: grid;
  gap: 56px;
  article {
    display: grid;
    grid-template-columns: 220px minmax(0, 720px);
    gap: 32px;
    align-items: baseline;
  }
  h2 + p {
    margin: 12px 0;
  }
}
@media (max-width: 768px) {
  .pz .pz-news {
    gap: 40px;
    article {
      grid-template-columns: minmax(0, 1fr);
      gap: 8px;
    }
  }
}
</style>
