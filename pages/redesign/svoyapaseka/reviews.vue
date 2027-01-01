<script lang="ts" setup>
import PzForm from '~/components/redesign/svoyapaseka/PzForm.vue'

useSeoMeta({ title: 'Отзывы | Пасека Здоровья Букиных, концепт' })
const list = ref(pzReviews.map((r, i) => ({ id: i, liked: false, reply: '', ...r })))
const like = (r: (typeof list.value)[number]) => {
  r.up += r.liked ? -1 : 1
  r.liked = !r.liked
}
const fields = [
  { k: 'rate', l: 'Оценка', t: 'stars' as const },
  { k: 'name', l: 'Имя', req: true },
  { k: 'mail', l: 'E-mail', t: 'email' as const, req: true },
  { k: 'text', l: 'Отзыв', t: 'area' as const, req: true },
  { k: 'pic', l: 'Фото', t: 'file' as const },
]
const add = (v: Record<string, string>) => list.value.unshift({ id: list.value.length, liked: false, reply: '', name: v.name, date: 'только что', text: v.text, up: 0 })
</script>

<template>
  <div class="pz-wrap pz-page">
    <header class="pz-page__head"><h1 class="pz-h1">Отзывы наших клиентов</h1><p class="pz-lead">4,9 из 5 по 310 отзывам.</p></header>
    <div class="pz-two">
      <div class="pz-revs">
        <article v-for="r in list" :key="r.id">
          <p class="pz-revs__text">{{ r.text }}</p>
          <p class="pz-muted">{{ r.name }}, {{ r.date }}</p>
          <p v-if="r.reply" class="pz-revs__reply">Ответ пасеки: {{ r.reply }}</p>
          <button type="button" :aria-pressed="r.liked" @click="like(r)">Полезно{{ r.up ? `, ${r.up}` : '' }}</button>
        </article>
        <p><a :href="`${PZ_ORIG}storereviews`" target="_blank" rel="noopener" class="pz-link">Все 310 отзывов на svoyapaseka.ru</a></p>
      </div>
      <div class="pz-panel"><h2 class="pz-h4 pz-revs__h">Написать отзыв</h2><PzForm :fields="fields" button="Отправить отзыв" done="Спасибо за отзыв!" @sent="add" /></div>
    </div>
  </div>
</template>

<style lang="scss">
.pz .pz-revs {
  display: grid;
  gap: 48px;
  article button {
    min-height: 44px;
    color: var(--pz-muted);
    &:hover,
    &[aria-pressed='true'] {
      color: var(--pz-main);
    }
  }
}
.pz .pz-revs__text {
  max-width: 60ch;
  margin-bottom: 10px;
  font-size: 21px;
}
.pz .pz-revs__reply {
  margin: 14px 0 8px;
  padding: 18px 22px;
  border-radius: 20px;
  background: var(--pz-pale);
}
.pz .pz-revs__h {
  margin-bottom: 20px;
}
</style>
