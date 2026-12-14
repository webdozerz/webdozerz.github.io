<script lang="ts" setup>
import { mgPath } from '~/utils/mbgreen'
import { MG_WORKS_TOTAL, mgWorks } from '~/utils/mbgreen.data'
import MgGallery from '~/components/redesign/mbgreen/MgGallery.vue'

useSeoMeta({ title: 'Наши работы: фото двухъярусных кроватей — Green Mebel | Концепт редизайна' })
</script>

<template>
  <div class="mg-page mg-wrap">
    <nav class="mg-crumbs" aria-label="Навигация">
      <NuxtLink :to="mgPath()">Главная</NuxtLink>
      <span>Наши работы</span>
    </nav>
    <div class="mg-page__head">
      <h1>Фото двухъярусных кроватей</h1>
      <p>Наши кровати в хостелах, гостиницах и общежитиях. На сайте {{ MG_WORKS_TOTAL }} фото, в концепте — первые {{ mgWorks.length }}.</p>
    </div>
    <MgGallery />
  </div>
</template>
