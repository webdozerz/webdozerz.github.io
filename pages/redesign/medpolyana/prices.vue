<script lang="ts" setup>
import { mpPath, mpPrices } from '~/utils/medpolyana'

useSeoMeta({ title: 'Цены | Медовая поляна, концепт редизайна' })
</script>

<template>
  <div class="mp-wrap mp-page">
    <div class="mp-page__head">
      <h1 class="mp-h1">Цены</h1>
      <p class="mp-lead">Для заказов через сайт. В нашем отделе в ТЦ «Центральный» цены могут отличаться.</p>
    </div>
    <section v-for="g in mpPrices" :key="g.n" class="mp-price">
      <h2>{{ g.n }}</h2>
      <ul class="mp-rows">
        <li v-for="r in g.rows" :key="r[0]">
          <NuxtLink :to="mpPath(`/product/${r[2]}`)"><span>{{ r[0] }}</span><b>{{ r[1] }}</b></NuxtLink>
        </li>
      </ul>
    </section>
  </div>
</template>

<style lang="scss">
.mp .mp-price {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 24px 48px;
  + .mp-price {
    margin-top: 72px;
  }
  h2 {
    font-size: 28px;
  }
}
@media (max-width: 768px) {
  .mp .mp-price {
    grid-template-columns: minmax(0, 1fr);
    + .mp-price {
      margin-top: 48px;
    }
  }
}
</style>
