<script lang="ts" setup>
import { klBooks, klGroups, klPath, klPic, klProducts, klRub } from '~/utils/pchelaru'
import KlCard from '~/components/redesign/pchelaru/KlCard.vue'

useSeoMeta({ title: 'Магазин пасеки | Пасека Калёнова, концепт редизайна' })
</script>

<template>
  <div class="kl-wrap kl-page">
    <div class="kl-page__head">
      <h1 class="kl-h1">Магазин пасеки</h1>
      <p class="kl-lead">Матки и пчёлы без предоплаты: выбираете и платите на месте. Продукты вожу в Москву по средам.</p>
    </div>
    <section v-for="(g, i) in klGroups" :id="g.id" :key="g.id" :class="{ 'kl-sec': i }">
      <h2 class="kl-h2 kl-shop__h">{{ g.n }}</h2>
      <div class="kl-grid"><KlCard v-for="p in klProducts.filter((x) => x.g === g.id)" :key="p.id" :p="p" /></div>
    </section>
    <section class="kl-sec">
      <h2 class="kl-h2 kl-shop__h">Книги</h2>
      <div class="kl-grid">
        <NuxtLink v-for="b in klBooks" :key="b.id" :to="klPath(`/books/${b.id}`)" class="kl-card kl-card__link">
          <span class="kl-card__pic book"><img :src="klPic(b.pic)" :alt="b.n" width="800" height="960" loading="lazy" /></span>
          <span class="kl-card__name">{{ b.n }}</span>
          <span class="kl-card__short">{{ b.no }}</span>
          <span class="kl-card__buy"><span class="kl-card__price"><b>{{ klRub(b.price) }}</b> экземпляр</span></span>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<style lang="scss">
.kl {
  .kl-shop__h {
    margin-bottom: 32px;
  }
  .kl-card__link > .kl-card__buy {
    margin-top: auto;
    padding-top: 14px;
    min-height: 58px;
  }
  .kl-card__pic.book img {
    width: 72%;
  }
}
</style>
