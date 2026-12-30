<script lang="ts" setup>
import { KL_ORIG } from '~/utils/pchelaru'

useSeoMeta({ title: 'Согласие на обработку персональных данных | Концепт редизайна' })
</script>

<template>
  <div class="kl-wrap kl-page kl-text">
    <h1 class="kl-h2">Согласие на обработку персональных данных</h1>
    <p>В концепте формы ничего не отправляют и не сохраняют. Корзина хранится только в вашем браузере.</p>
    <p>Полный текст согласия и политики опубликован <a :href="`${KL_ORIG}soglasie-na-obrabotku-personalnyh-dannyh`" target="_blank" rel="noopener" class="kl-link">на действующем сайте пасеки</a>. При переносе он останется без изменений.</p>
  </div>
</template>
