<script lang="ts" setup>
import { chNews, chPath, chTotals, CH_ORIG } from '~/utils/cleverhobby'

useSeoMeta({ title: 'Новости — Клевер | Концепт редизайна' })
</script>

<template>
  <div class="ch-wrap ch-page">
    <nav class="ch-crumbs" aria-label="Навигация">
      <NuxtLink :to="chPath()">Главная</NuxtLink>
      <span>Новости</span>
    </nav>
    <h1>Новости</h1>
    <p class="ch-lead">Новинки, подборки к праздникам и новые магазины, где продаются наши наборы.</p>

    <div class="ch-newslist">
      <a v-for="n in chNews" :key="n.url" :href="n.url" target="_blank" rel="noopener" class="ch-newslist__item">
        <time>{{ n.date }}</time>
        <span>{{ n.text }}</span>
      </a>
    </div>
    <p class="ch-newslist__more">
      Здесь последние новости. Архив за 2011–2026 годы ({{ chTotals.newsPages }} страниц) лежит на
      <a :href="`${CH_ORIG}news/`" target="_blank" rel="noopener" class="ch-link">cleverhobby.ru</a>.
    </p>
  </div>
</template>

<style lang="scss">
.ch .ch-newslist {
  display: grid;
  max-width: 920px;
  margin-top: 48px;
  border-top: 1px solid var(--ch-line);
  &__item {
    display: grid;
    grid-template-columns: 130px minmax(0, 1fr);
    gap: 24px;
    align-items: baseline;
    padding: 22px 0;
    border-bottom: 1px solid var(--ch-line);
    time {
      color: var(--ch-muted);
    }
    span {
      font-size: 19px;
      font-weight: 600;
    }
    &:hover span {
      color: var(--ch-berry);
    }
  }
  &__more {
    margin-top: 28px;
    color: var(--ch-muted);
  }
}
@media (max-width: 768px) {
  .ch .ch-newslist {
    margin-top: 28px;
    &__item {
      grid-template-columns: minmax(0, 1fr);
      gap: 4px;
      span {
        font-size: 17px;
      }
    }
  }
}
</style>
