<script lang="ts" setup>
import { MS_ORIG, msContacts, msPath } from '~/utils/22bee2'

useSeoMeta({ title: 'Обработка персональных данных, «Мёд и Соты» | Концепт редизайна' })
</script>

<template>
  <div class="ms-wrap ms-page ms-thanks">
    <h1 class="ms-h2">Обработка персональных данных</h1>
    <p class="ms-lead">В концепте формы ничего не отправляют: имя и телефон остаются в вашем браузере.</p>
    <p>
      Действующий текст согласия опубликован на <a :href="`${MS_ORIG}users/agreement`" target="_blank" rel="noopener" class="ms-link">сайте 22bee.ru</a>. {{ msContacts.legal }}, {{ msContacts.address }}, {{ msContacts.mail }}.
    </p>
    <NuxtLink :to="msPath()" class="ms-btn ms-btn--soft">На главную</NuxtLink>
  </div>
</template>
