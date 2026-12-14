<script lang="ts" setup>
// Отзыв о магазине: заголовок, текст, оценка, имя, город и дата — как в их модуле отзывов
import type { MgReview } from '~/utils/mbgreen.data'
import MgIcon from '~/components/redesign/mbgreen/MgIcon.vue'

defineProps<{ r: MgReview }>()
</script>

<template>
  <article class="mg-rev">
    <div class="mg-rev__stars" :aria-label="`Оценка ${r.r} из 5`">
      <MgIcon v-for="i in 5" :key="i" name="star" :class="{ 'is-off': i > r.r }" />
    </div>
    <h3 v-if="r.t">{{ r.t }}</h3>
    <p>{{ r.x }}</p>
    <p class="mg-rev__who">{{ r.who }}<template v-if="r.d"> · {{ r.d }}</template></p>
  </article>
</template>
