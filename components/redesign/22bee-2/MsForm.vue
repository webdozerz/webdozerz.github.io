<script lang="ts" setup>
// «Получить прайс»: поля как у оригинала (имя, телефон с MAX или WhatsApp, согласие), отправка — демо
import { msPath } from '~/utils/22bee2'
import { useMedSoty } from '~/composables/useMedSoty'
import MsPhone from '~/components/redesign/22bee/BzPhone.vue'

const { form } = useMedSoty()
const agree = ref(true)
const err = ref('')
const done = ref(false)
const send = () => {
  err.value = !form.value.name.trim()
    ? 'Напишите, как к вам обращаться'
    : form.value.phone.replace(/\D/g, '').length !== 11
      ? 'Проверьте номер телефона'
      : !agree.value
        ? 'Без согласия мы не можем принять заявку'
        : ''
  done.value = !err.value
}
</script>

<template>
  <div v-if="done" class="ms-done" role="status">
    <h3>Спасибо, {{ form.name.trim() }}!</h3>
    <p>На настоящем сайте хозяин получил бы ваш номер {{ form.phone }} и прислал прайс в {{ form.via }}. Это концепт, поэтому заявка никуда не ушла.</p>
    <button type="button" class="ms-btn ms-btn--soft" @click="done = false">Вернуться к форме</button>
  </div>
  <form v-else class="ms-form" novalidate @submit.prevent="send">
    <label>Имя<input v-model="form.name" type="text" autocomplete="name" required /></label>
    <label>Телефон<MsPhone v-model="form.phone" required /></label>
    <div class="ms-form__via">
      <span>Куда прислать</span>
      <div class="ms-seg" role="group" aria-label="Куда прислать прайс">
        <button v-for="v in ['MAX', 'WhatsApp']" :key="v" type="button" :class="{ on: form.via === v }" :aria-pressed="form.via === v" @click="form.via = v">{{ v }}</button>
      </div>
    </div>
    <label class="ms-check"><input v-model="agree" type="checkbox" required /><span>Согласен на <NuxtLink :to="msPath('/policy')">обработку персональных данных</NuxtLink></span></label>
    <p v-if="err" class="ms-form__err" role="alert">{{ err }}</p>
    <button type="submit" class="ms-btn ms-btn--main">Получить прайс</button>
  </form>
</template>
