<script lang="ts" setup>
import { chPath } from '~/utils/cleverhobby'

useSeoMeta({ title: 'Страница не найдена — Клевер | Концепт редизайна' })
</script>

<template>
  <div class="ch-wrap ch-page">
    <div class="ch-panel">
      <h1>Страница не найдена</h1>
      <p class="ch-lead">Возможно, набор снят с производства или адрес набран с ошибкой. В каталоге 611 наборов в 17 техниках.</p>
      <div style="display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px">
        <NuxtLink :to="chPath('/catalog')" class="ch-btn ch-btn--main">Каталог продукции</NuxtLink>
        <NuxtLink :to="chPath()" class="ch-btn ch-btn--line">На главную</NuxtLink>
      </div>
    </div>
  </div>
</template>
