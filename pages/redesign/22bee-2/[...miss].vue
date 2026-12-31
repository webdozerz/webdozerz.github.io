<script lang="ts" setup>
import { msPath } from '~/utils/22bee2'

useSeoMeta({ title: 'Страница не найдена, «Мёд и Соты» | Концепт редизайна' })
</script>

<template>
  <div class="ms-wrap ms-page ms-thanks">
    <h1 class="ms-h2">Такой страницы нет</h1>
    <p class="ms-lead">Возможно, ссылка устарела. Сорта и цены на главной.</p>
    <NuxtLink :to="{ path: msPath(), hash: '#med' }" class="ms-btn ms-btn--main">Сорта и цены</NuxtLink>
  </div>
</template>
