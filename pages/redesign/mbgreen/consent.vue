<script lang="ts" setup>
import { mgPath } from '~/utils/mbgreen'
import { mgConsent } from '~/utils/mbgreen.texts'

useSeoMeta({ title: 'Согласие на обработку персональных данных — Green Mebel | Концепт редизайна' })
const paras = mgConsent.split(/(?<=\.)\s(?=(?:Мы,|Обработка|Настоящим особо|Настоящее согласие|Срок действия|Обращаем))/)
</script>

<template>
  <div class="mg-page mg-wrap">
    <nav class="mg-crumbs" aria-label="Навигация">
      <NuxtLink :to="mgPath()">Главная</NuxtLink>
      <span>Обработка персональных данных</span>
    </nav>
    <article class="mg-prose">
      <h1>Согласие на обработку персональных данных</h1>
      <p v-for="(p, i) in paras" :key="i">{{ p }}</p>
      <p><NuxtLink :to="mgPath('/policy')">Политика в отношении обработки персональных данных</NuxtLink></p>
    </article>
  </div>
</template>
