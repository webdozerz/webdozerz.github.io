<script lang="ts" setup>
// Заявка, обратный звонок и чат: поля как у оригинала, отправка — демо
import { mpContacts, mpPath } from '~/utils/medpolyana'
import MpPhone from './MpPhone.vue'

const props = withDefaults(defineProps<{ text?: string; tabs?: boolean }>(), { text: '', tabs: false })
const modes = ['Заявка', 'Обратный звонок', 'Чат']
const mode = ref(0)
const f = reactive({ name: '', phone: '', mail: '', text: props.text })
const err = ref('')
const done = ref('')
watch(
  () => props.text,
  (t) => {
    f.text = t
    done.value = ''
  },
)
const setMode = (i: number) => {
  mode.value = i
  done.value = ''
  err.value = ''
}
const send = () => {
  err.value = ''
  if (mode.value === 2) {
    if (!f.text.trim()) err.value = 'Напишите ваш вопрос'
  } else if (!f.name.trim()) err.value = 'Напишите, как к вам обращаться'
  else if (f.phone.replace(/\D/g, '').length !== 11) err.value = 'Проверьте номер телефона'
  if (err.value) return
  done.value = [mode.value !== 2 && `${f.name.trim()}, ${f.phone}`, mode.value !== 2 && f.mail, mode.value !== 1 && f.text.trim()].filter(Boolean).join('\n')
}
</script>

<template>
  <form class="mp-form" novalidate @submit.prevent="send">
    <div v-if="tabs" class="mp-seg" role="group" aria-label="Как связаться">
      <button v-for="(m, i) in modes" :key="m" type="button" :class="{ on: mode === i }" :aria-pressed="mode === i" @click="setMode(i)">{{ m }}</button>
    </div>
    <div v-if="done" class="mp-form__done" role="status">
      <b>Это концепт, заявка никуда не ушла</b>
      <p>На настоящем сайте хозяева получили бы такое сообщение:</p>
      <pre>{{ done }}</pre>
      <button type="button" class="mp-btn mp-btn--soft" @click="done = ''">Вернуться к форме</button>
    </div>
    <template v-else>
      <template v-if="mode !== 2">
        <label>Ваше имя<input v-model="f.name" type="text" autocomplete="name" required /></label>
        <label>Телефон<MpPhone v-model="f.phone" required /></label>
        <label v-if="mode === 0">E-mail, если удобнее почтой<input v-model="f.mail" type="email" autocomplete="email" /></label>
      </template>
      <label v-if="mode !== 1">{{ mode === 2 ? 'Ваш вопрос' : 'Что заказать' }}<textarea v-model="f.text" rows="3" /></label>
      <p v-if="err" class="mp-form__err" role="alert">{{ err }}</p>
      <button type="submit" class="mp-btn mp-btn--main">{{ mode === 1 ? 'Жду звонка' : 'Отправить' }}</button>
      <p class="mp-form__note">
        Нажимая кнопку, вы соглашаетесь с <NuxtLink :to="mpPath('/policy')">политикой конфиденциальности</NuxtLink>. Можно и просто позвонить:
        <a :href="mpContacts.tel">{{ mpContacts.phone }}</a>
      </p>
    </template>
  </form>
</template>
