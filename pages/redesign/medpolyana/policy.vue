<script lang="ts" setup>
import { mpContacts } from '~/utils/medpolyana'

useSeoMeta({ title: 'Политика конфиденциальности | Медовая поляна, концепт редизайна' })
</script>

<template>
  <div class="mp-wrap mp-page">
    <div class="mp-page__head">
      <h1 class="mp-h2">Политика конфиденциальности</h1>
      <p class="mp-lead">Место для политики и пользовательского соглашения. На настоящем сайте здесь будет текст с реквизитами хозяйства.</p>
    </div>
    <p>Вопросы о персональных данных: <a class="mp-link" :href="`mailto:${mpContacts.mail}`">{{ mpContacts.mail }}</a></p>
  </div>
</template>
