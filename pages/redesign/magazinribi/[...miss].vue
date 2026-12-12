<script lang="ts" setup>
import { rlPath } from '~/utils/magazinribi'

useSeoMeta({ title: 'Страница не найдена — Рыбная Лавка | Концепт редизайна' })
</script>

<template>
  <div class="rl-wrap">
    <div class="rl-empty" style="margin-top: 32px">
      <b style="font-size: 24px">Страница не найдена</b>
      <p>Возможно, адрес изменился или раздел переехал.</p>
      <NuxtLink :to="rlPath('/catalog')" class="rl-btn rl-btn--main">Открыть каталог</NuxtLink>
    </div>
  </div>
</template>
