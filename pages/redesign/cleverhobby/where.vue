<script lang="ts" setup>
import { chAsset, chPath, chShops } from '~/utils/cleverhobby'

useSeoMeta({ title: 'Где купить — Клевер | Концепт редизайна' })
</script>

<template>
  <div class="ch-wrap ch-page">
    <nav class="ch-crumbs" aria-label="Навигация">
      <NuxtLink :to="chPath()">Главная</NuxtLink>
      <span>Где купить</span>
    </nav>
    <h1>Где купить</h1>
    <p class="ch-lead">Наборы «Клевера» продают интернет-магазины и маркетплейсы, а оптом — партнёры по всей стране.</p>

    <section class="ch-sec ch-sec--mid">
      <div class="ch-head2"><h2>Онлайн и в розницу</h2></div>
      <div class="ch-shops">
        <a v-for="s in chShops.retail" :key="s.n" :href="s.url" target="_blank" rel="noopener" class="ch-shop" :title="s.n"><img v-if="s.logo" :src="chAsset(`img/shops/${s.logo}`)" :alt="s.n" loading="lazy" /><template v-else>{{ s.n }}</template></a>
      </div>
    </section>

    <section class="ch-sec ch-sec--mid">
      <div class="ch-head2">
        <div>
          <h2>Оптом</h2>
          <p>Купить наши наборы оптом можно у партнёров или напрямую у нас.</p>
        </div>
        <NuxtLink :to="chPath('/opt')" class="ch-btn ch-btn--main">Прайс от производителя</NuxtLink>
      </div>
      <div class="ch-shops">
        <a v-for="s in chShops.opt" :key="s.n" :href="s.url" target="_blank" rel="noopener" class="ch-shop" :title="s.n"><img v-if="s.logo" :src="chAsset(`img/shops/${s.logo}`)" :alt="s.n" loading="lazy" /><template v-else>{{ s.n }}</template></a>
      </div>
    </section>
  </div>
</template>
