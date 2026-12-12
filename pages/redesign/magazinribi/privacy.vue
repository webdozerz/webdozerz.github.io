<script lang="ts" setup>
import { rlPath } from '~/utils/magazinribi'
import { rlDocs } from '~/utils/magazinribi.data'

useSeoMeta({ title: 'Политика конфиденциальности — Рыбная Лавка | Концепт редизайна' })
</script>

<template>
  <div class="rl-wrap">
    <nav class="rl-crumbs" aria-label="Хлебные крошки">
      <NuxtLink :to="rlPath()">Главная</NuxtLink><span>›</span><span aria-current="page">Политика конфиденциальности</span>
    </nav>
    <h1 class="rl-title">Политика конфиденциальности</h1>
    <!-- текст оригинала без изменений -->
    <div class="rl-prose rl-doc" v-html="rlDocs.privacy" />
  </div>
</template>
