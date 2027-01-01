<script lang="ts" setup>
import PzCard from '~/components/redesign/svoyapaseka/PzCard.vue'

const post = pzPosts.find((p) => p.id === useRoute().params.id && p.body)
if (!post) throw createError({ statusCode: 404, statusMessage: 'Такой статьи нет' })
useSeoMeta({ title: `${post.n} | Пасека Здоровья Букиных, концепт` })
const buy = (post.buy ?? []).map((i) => pzProduct(i)!).filter(Boolean)
</script>

<template>
  <div class="pz-wrap pz-page">
    <article class="pz-prose pz-article">
      <p class="pz-crumb"><NuxtLink :to="pzPath('/blog')" class="pz-link">Блог</NuxtLink></p>
      <h1 class="pz-h1">{{ post.n }}</h1>
      <p class="pz-muted">{{ post.date }}</p>
      <p class="pz-lead">{{ post.lead }}</p>
      <template v-for="(b, i) in post.body" :key="i">
        <h2 v-if="b.h">{{ b.h }}</h2>
        <img v-if="b.pic !== undefined" :src="`${PZ_IMG}b/${b.pic}.webp`" alt="" loading="lazy" />
        <p v-if="b.p">{{ b.p }}</p>
        <ul v-if="b.li"><li v-for="x in b.li" :key="x">{{ x }}</li></ul>
      </template>
    </article>
    <section v-if="buy.length" class="pz-sec"><div class="pz-sec__head"><h2 class="pz-h2">Товары из статьи</h2></div><div class="pz-grid"><PzCard v-for="p in buy" :key="p.id" :p="p" /></div></section>
  </div>
</template>

<style lang="scss">
.pz .pz-article {
  img {
    width: 100%;
    max-height: 480px;
    margin-top: 24px;
    object-fit: cover;
    border-radius: var(--pz-r);
  }
  .pz-crumb {
    margin: 0 0 24px;
  }
}
</style>
