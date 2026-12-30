<script lang="ts" setup>
import { mpPath } from '~/utils/medpolyana'

useSeoMeta({ title: 'Страница не найдена | Медовая поляна, концепт редизайна' })
</script>

<template>
  <div class="mp-wrap mp-page">
    <div class="mp-page__head">
      <h1 class="mp-h1">Такой страницы нет</h1>
      <p class="mp-lead">Возможно, адрес изменился. Мёд и цены на месте.</p>
    </div>
    <NuxtLink :to="mpPath('/products')" class="mp-btn mp-btn--main">Посмотреть мёд</NuxtLink>
  </div>
</template>
