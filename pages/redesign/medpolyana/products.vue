<script lang="ts" setup>
import { mpByCat, mpCats, mpPath } from '~/utils/medpolyana'
import MpCard from '~/components/redesign/medpolyana/MpCard.vue'

useSeoMeta({ title: 'Продукты нашего хозяйства | Медовая поляна, концепт редизайна' })
</script>

<template>
  <div class="mp-wrap mp-page">
    <div class="mp-page__head">
      <h1 class="mp-h1">Продукты нашего хозяйства</h1>
      <nav class="mp-chips" aria-label="Разделы">
        <NuxtLink v-for="c in mpCats" :key="c.id" :to="{ hash: `#${c.id}` }" class="mp-btn mp-btn--soft">{{ c.n }}</NuxtLink>
      </nav>
    </div>
    <section v-for="c in mpCats" :id="c.id" :key="c.id" class="mp-cat">
      <h2 class="mp-h2">{{ c.n }}</h2>
      <div class="mp-grid"><MpCard v-for="p in mpByCat(c.id)" :key="p.id" :p="p" /></div>
    </section>
    <p class="mp-lead mp-cat">
      Цены действуют для заказов через сайт. В нашем отделе в ТЦ «Центральный» они могут отличаться.
      <NuxtLink :to="mpPath('/prices')" class="mp-link">Весь прайс</NuxtLink>
    </p>
  </div>
</template>

<style lang="scss">
.mp {
  .mp-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 32px;
  }
  .mp-cat + .mp-cat {
    margin-top: 96px;
  }
  .mp-cat .mp-grid {
    margin-top: 32px;
  }
}
@media (max-width: 768px) {
  .mp {
    .mp-cat + .mp-cat {
      margin-top: 64px;
    }
    .mp-chips .mp-btn {
      min-height: 44px;
      padding: 0 18px;
      font-size: 15px;
    }
  }
}
</style>
