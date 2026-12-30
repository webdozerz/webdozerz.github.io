<script lang="ts" setup>
import { klNews, klPath } from '~/utils/pchelaru'

useSeoMeta({ title: 'Новости | Пасека Калёнова, концепт редизайна' })
</script>

<template>
  <div class="kl-wrap kl-page">
    <div class="kl-page__head"><h1 class="kl-h1">Новости</h1></div>
    <article v-for="n in klNews" :key="n.t" class="kl-qa kl-news">
      <small>{{ n.d }}</small>
      <div>
        <h2>{{ n.t }}</h2>
        <p v-if="n.x">{{ n.x }}</p>
        <a v-if="n.u" :href="n.u" target="_blank" rel="noopener" class="kl-link">Перейти в проект</a>
        <NuxtLink v-if="n.to" :to="klPath(n.to)" class="kl-link">{{ n.to === '/books' ? 'Книги' : 'Маточное молочко' }}</NuxtLink>
      </div>
    </article>
  </div>
</template>

<style lang="scss">
.kl .kl-news {
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr);
  gap: 24px;
  h2 {
    max-width: 40ch;
    font-size: 24px;
    line-height: 1.3;
  }
  small {
    margin-top: 6px;
  }
  .kl-link {
    display: inline-block;
    margin-top: 12px;
  }
}
@media (max-width: 768px) {
  .kl .kl-news {
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }
}
</style>
