<script lang="ts" setup>
// Обратный звонок оригинала: одно поле «телефон», согласие строкой. Заявка никуда не уходит.
import { STC_ORIG } from '~/utils/startCollege'
import ScPhone from './ScPhone.vue'

const tel = ref('')
const err = ref(false)
const ok = ref(false)
const send = () => {
  err.value = tel.value.replace(/\D/g, '').length !== 11
  if (!err.value) ok.value = true
}
watch(tel, () => (err.value = false))
</script>

<template>
  <p v-if="ok" class="stc-form__ok" role="status">Спасибо! Это демо, заявка никуда не отправлена.</p>
  <form v-else class="stc-form" novalidate @submit.prevent="send">
    <div class="stc-form__row">
      <label class="stc-field" :class="{ 'is-err': err }">
        <span>Телефон</span>
        <ScPhone v-model="tel" />
      </label>
      <button type="submit" class="stc-btn stc-btn--main">Отправить</button>
    </div>
    <p v-if="err" class="stc-form__err" role="alert">Проверьте номер: в нём должно быть 11 цифр</p>
    <p class="stc-form__agree">
      Нажимая «Отправить», вы даёте
      <a :href="`${STC_ORIG}soglasya-obrabotka-dannyi`" target="_blank" rel="noopener">согласие на обработку персональных данных</a>
    </p>
  </form>
</template>
