<script lang="ts" setup>
// Запись новости: текст и фото (кухня с выкатным столом, телевизор в фасаде и др.)
import { dnImg, dnNews, dnPath } from '~/utils/donator'
import { useDnUi } from '~/composables/useDonator'
const route = useRoute()
const ui = useDnUi()
const n = computed(() => dnNews.find((x) => x.id === Number(route.params.id)))
if (!n.value) throw createError({ statusCode: 404, statusMessage: 'Новость не найдена', fatal: true })
const it = computed(() => n.value!)
useSeoMeta({ title: () => `${it.value.t} — Донатор | Концепт редизайна` })
const zoom = (i: number) => (ui.gallery.value = { pics: it.value.imgs, i, cap: it.value.t })
const i = computed(() => dnNews.findIndex((x) => x.id === it.value.id))
</script>

<template>
  <div class="dn-wrap dn-top">
    <nav class="dn-crumbs" aria-label="Хлебные крошки">
      <NuxtLink :to="dnPath()">Главная</NuxtLink>
      <span><NuxtLink :to="dnPath('/news')">Новости</NuxtLink></span>
    </nav>
    <article class="dn-post">
      <time>{{ it.date }}</time>
      <h1 class="dn-title">{{ it.t }}</h1>
      <div class="dn-prose dn-post__text">
        <p v-for="t in it.body" :key="t">{{ t }}</p>
      </div>
      <div v-if="it.imgs.length" class="dn-post__pics">
        <button v-for="(im, k) in it.imgs" :key="im" type="button" @click="zoom(k)">
          <img :src="dnImg(im)" alt="" width="400" height="300" loading="lazy" />
        </button>
      </div>
      <nav class="dn-post__nav" aria-label="Другие новости">
        <NuxtLink v-if="dnNews[i + 1]" :to="dnPath(`/news/${dnNews[i + 1].id}`)"><small>Раньше</small>{{ dnNews[i + 1].t }}</NuxtLink>
        <NuxtLink v-if="i > 0" :to="dnPath(`/news/${dnNews[i - 1].id}`)" class="is-next"><small>Позже</small>{{ dnNews[i - 1].t }}</NuxtLink>
      </nav>
      <NuxtLink :to="dnPath('/news')" class="dn-more">К списку новостей</NuxtLink>
    </article>
  </div>
</template>
