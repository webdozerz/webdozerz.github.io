<script lang="ts" setup>
// Отзывы о магазине: все 28 с их сайта постранично + форма их модуля (тема, сообщение, имя, город, почта, оценка)
import { mgPath } from '~/utils/mbgreen'
import { mgReviews } from '~/utils/mbgreen.data'
import MgRev from '~/components/redesign/mbgreen/MgRev.vue'
import MgIcon from '~/components/redesign/mbgreen/MgIcon.vue'

useSeoMeta({ title: 'Отзывы покупателей — Green Mebel | Концепт редизайна' })
const PER = 9
const page = ref(1)
const pages = Math.ceil(mgReviews.length / PER)
const shown = computed(() => mgReviews.slice((page.value - 1) * PER, page.value * PER))
const avg = (mgReviews.reduce((s, r) => s + r.r, 0) / mgReviews.length).toLocaleString('ru-RU', { maximumFractionDigits: 1 })
const goPage = (n: number) => {
  page.value = n
  if (import.meta.client) document.getElementById('revs')?.scrollIntoView({ behavior: 'smooth' })
}

const f = reactive({ topic: '', text: '', name: '', city: '', email: '', star: 0 })
const err = ref('')
const sent = ref(false)
const form = ref(false)
const submit = () => {
  if (f.text.trim().length < 10) return (err.value = 'Напишите отзыв — от 10 символов')
  if (!f.star) return (err.value = 'Поставьте оценку')
  if (f.email && !/.+@.+\..+/.test(f.email)) return (err.value = 'Проверьте адрес почты')
  err.value = ''
  sent.value = true
}
</script>

<template>
  <div class="mg-page mg-wrap">
    <nav class="mg-crumbs" aria-label="Навигация">
      <NuxtLink :to="mgPath()">Главная</NuxtLink>
      <span>Отзывы</span>
    </nav>
    <div id="revs" class="mg-page__head mg-revpage__head">
      <div>
        <h1>Отзывы покупателей</h1>
        <p>{{ mgReviews.length }} отзывов, средняя оценка {{ avg }} из 5. Пишут хостелы, гостевые дома и семьи из Москвы и других городов.</p>
      </div>
      <button type="button" class="mg-btn mg-btn--main" @click="form = !form">Написать отзыв</button>
    </div>

    <div v-if="form" class="mg-panel mg-revpage__form">
      <form v-if="!sent" class="mg-form" novalidate @submit.prevent="submit">
        <h2>Ваш отзыв о магазине</h2>
        <div class="mg-form__grid">
          <label class="mg-field"><span>Тема</span><input v-model="f.topic" type="text" placeholder="Например, кровати для хостела" /></label>
          <label class="mg-field"><span>Имя</span><input v-model="f.name" type="text" autocomplete="name" /></label>
          <label class="mg-field mg-field--wide"><span>Сообщение *</span><textarea v-model="f.text" /></label>
          <label class="mg-field"><span>Город</span><input v-model="f.city" type="text" autocomplete="address-level2" /></label>
          <label class="mg-field"><span>E-Mail (не публикуется)</span><input v-model="f.email" type="email" autocomplete="email" /></label>
        </div>
        <div class="mg-field">
          <span>Оценка *</span>
          <div class="mg-stars" role="radiogroup" aria-label="Оценка">
            <button v-for="i in 5" :key="i" type="button" role="radio" :aria-checked="f.star === i" :aria-label="`${i} из 5`" :class="{ 'is-on': i <= f.star }" @click="f.star = i">
              <MgIcon name="star" />
            </button>
          </div>
        </div>
        <p v-if="err" class="mg-form__err">{{ err }}</p>
        <button type="submit" class="mg-btn mg-btn--main mg-revpage__send">Отправить</button>
      </form>
      <div v-else class="mg-done">
        <MgIcon name="check" />
        <h2>Спасибо за отзыв!</h2>
        <p>Он появится после проверки. Это демо: отзыв никуда не отправлен.</p>
      </div>
    </div>

    <div class="mg-revs">
      <MgRev v-for="r in shown" :key="r.x" :r="r" />
    </div>
    <div v-if="pages > 1" class="mg-pager">
      <button v-for="n in pages" :key="n" type="button" :class="{ 'is-on': n === page }" :aria-current="n === page ? 'page' : undefined" @click="goPage(n)">{{ n }}</button>
    </div>
  </div>
</template>

<style lang="scss">
.mg {
  .mg-revpage__head {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 20px 32px;
    flex-wrap: wrap;
  }
  .mg-revpage__form {
    margin-bottom: 40px;
    h2 {
      font-size: 24px;
    }
    .mg-form {
      max-width: 820px;
    }
  }
  .mg-revpage__send {
    justify-self: start;
  }

}
</style>
