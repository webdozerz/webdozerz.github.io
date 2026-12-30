<script lang="ts" setup>
import { klBooks, klMenu, klMore, klPath, klProducts, klStrip } from '~/utils/pchelaru'
import { klArticles } from '~/utils/pchelaru.data'

useSeoMeta({ title: 'Карта сайта | Пасека Калёнова, концепт редизайна' })
</script>

<template>
  <div class="kl-wrap kl-page">
    <div class="kl-page__head"><h1 class="kl-h1">Карта сайта</h1></div>
    <div class="kl-tree">
      <section>
        <h2>Разделы</h2>
        <NuxtLink v-for="m in [...klMenu, ...klStrip, ...klMore]" :key="m.to" :to="klPath(m.to)">{{ m.n }}</NuxtLink>
      </section>
      <section>
        <h2>Магазин и книги</h2>
        <NuxtLink v-for="p in klProducts" :key="p.id" :to="klPath(`/product/${p.id}`)">{{ p.n }}</NuxtLink>
        <NuxtLink v-for="b in klBooks" :key="b.id" :to="klPath(`/books/${b.id}`)">{{ b.n }}</NuxtLink>
        <NuxtLink :to="klPath('/books/all')">Все три книги</NuxtLink>
      </section>
      <section>
        <h2>Статьи</h2>
        <template v-for="a in klArticles" :key="a.u">
          <NuxtLink v-if="a.id" :to="klPath(`/articles/${a.id}`)">{{ a.t }}</NuxtLink>
          <a v-else :href="a.u" target="_blank" rel="noopener">{{ a.t }}</a>
        </template>
      </section>
    </div>
  </div>
</template>

<style lang="scss">
.kl .kl-tree {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 48px;
  h2 {
    margin-bottom: 16px;
    font-size: 26px;
  }
  a {
    display: block;
    padding: 6px 0;
    text-decoration: none;
    &:hover {
      color: var(--kl-main);
    }
  }
}
@media (max-width: 768px) {
  .kl .kl-tree {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
