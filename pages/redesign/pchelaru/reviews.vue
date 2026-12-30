<script lang="ts" setup>
import { klReviews } from '~/utils/pchelaru.data'
import { klPath } from '~/utils/pchelaru'
import KlForm from '~/components/redesign/pchelaru/KlForm.vue'

useSeoMeta({ title: 'Отзывы о книгах | Пасека Калёнова, концепт редизайна' })
</script>

<template>
  <div class="kl-wrap kl-page">
    <div class="kl-page__head">
      <h1 class="kl-h1">Отзывы о книгах</h1>
      <p class="kl-lead"><NuxtLink :to="klPath('/books')" class="kl-link">Книги Дмитрия Калёнова</NuxtLink></p>
    </div>
    <article v-for="r in klReviews" :key="r.t" class="kl-qa">
      <p>{{ r.t }}</p>
      <small>{{ r.n }}, {{ r.d }}</small>
    </article>
    <section class="kl-sec kl-panel kl-split">
      <div class="kl-text">
        <h2 class="kl-h2">Оставить отзыв</h2>
        <p>Прочитали книгу или были на семинаре? Расскажите. Отзыв появится после проверки.</p>
      </div>
      <KlForm form="ask" btn="Отправить отзыв" subject="Отзыв о книге" moderated />
    </section>
  </div>
</template>
