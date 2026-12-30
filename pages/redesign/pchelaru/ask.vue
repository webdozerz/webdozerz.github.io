<script lang="ts" setup>
import { KL_ORIG, klContacts } from '~/utils/pchelaru'
import { klAnswers, klQuestions } from '~/utils/pchelaru.data'
import KlForm from '~/components/redesign/pchelaru/KlForm.vue'

useSeoMeta({ title: 'Спроси Калёнова | Концепт редизайна' })
</script>

<template>
  <div class="kl-wrap kl-page">
    <div class="kl-page__head"><h1 class="kl-h1">Спроси Калёнова</h1></div>
    <div class="kl-panel kl-split">
      <div class="kl-text">
        <h2 class="kl-h2">Задайте вопрос</h2>
        <p>Отвечаю в видеороликах и постах.</p>
        <div class="kl-btns">
          <a :href="klContacts.sponsr" target="_blank" rel="noopener" class="kl-btn kl-btn--soft">Sponsr</a>
          <a :href="klContacts.dzen" target="_blank" rel="noopener" class="kl-btn kl-btn--soft">Дзен</a>
          <a :href="klContacts.youtube" target="_blank" rel="noopener" class="kl-btn kl-btn--soft">YouTube</a>
        </div>
      </div>
      <KlForm form="ask" btn="Задать вопрос" moderated />
    </div>
    <section class="kl-sec">
      <h2 class="kl-h2 kl-ask__h">Вопросы и ответы</h2>
      <article v-for="x in klAnswers" :key="x.d + x.n" class="kl-qa">
        <h3>{{ x.q }}</h3>
        <p>{{ x.a }}</p>
        <small>{{ x.n }}, {{ x.d }}</small>
      </article>
    </section>
    <section class="kl-sec">
      <h2 class="kl-h2 kl-ask__h">Недавно спросили</h2>
      <article v-for="x in klQuestions" :key="x.d + x.n" class="kl-qa">
        <h3>{{ x.q }}</h3>
        <small>{{ x.n }}, {{ x.d }}</small>
      </article>
      <a :href="`${KL_ORIG}sprosi-kalenova`" target="_blank" rel="noopener" class="kl-btn kl-btn--soft kl-ask__all">Все вопросы на действующем сайте</a>
    </section>
  </div>
</template>

<style lang="scss">
.kl {
  .kl-ask__h {
    margin-bottom: 32px;
  }
  .kl-ask__all {
    margin-top: 32px;
  }
}
</style>
