<script lang="ts" setup>
import { mpPath } from '~/utils/medpolyana'
import MpPhone from '~/components/redesign/medpolyana/MpPhone.vue'

useSeoMeta({ title: 'Личный кабинет | Медовая поляна, концепт редизайна' })
const tabs = ['Регистрация', 'Вход', 'Забыли пароль']
const tab = ref(0)
const phone = ref('')
const note = ref('')
const go = (i: number) => {
  tab.value = i
  note.value = ''
}
const demo = () => (note.value = 'Это концепт: данные никуда не отправляются и не сохраняются.')
</script>

<template>
  <div class="mp-wrap mp-page">
    <div class="mp-acc">
      <h1 class="mp-h2">{{ ['Регистрация', 'Вход', 'Восстановление пароля'][tab] }}</h1>
      <div class="mp-seg" role="group" aria-label="Кабинет">
        <button v-for="(t, i) in tabs" :key="t" type="button" :class="{ on: tab === i }" :aria-pressed="tab === i" @click="go(i)">{{ t }}</button>
      </div>
      <form class="mp-form" @submit.prevent="demo">
        <template v-if="tab === 0">
          <label>Имя<input type="text" autocomplete="name" required /></label>
          <label>Телефон<MpPhone v-model="phone" required /></label>
        </template>
        <label>E-mail<input type="email" autocomplete="email" required /></label>
        <label v-if="tab < 2">Пароль<input type="password" :autocomplete="tab ? 'current-password' : 'new-password'" required /></label>
        <template v-if="tab === 0">
          <label>Повторите пароль<input type="password" autocomplete="new-password" required /></label>
          <label>Название компании, если заказываете для неё<input type="text" autocomplete="organization" /></label>
          <label>Примечание<textarea rows="2" /></label>
        </template>
        <p v-if="note" role="status">{{ note }}</p>
        <button type="submit" class="mp-btn mp-btn--main">{{ ['Зарегистрироваться', 'Войти', 'Напомнить пароль'][tab] }}</button>
        <button v-if="tab < 2" type="button" class="mp-btn mp-btn--soft" @click="demo">Войти через ВКонтакте</button>
        <p v-if="tab === 0" class="mp-form__note">Регистрируясь, вы соглашаетесь с <NuxtLink :to="mpPath('/policy')">политикой конфиденциальности</NuxtLink>.</p>
      </form>
    </div>
  </div>
</template>

<style lang="scss">
.mp .mp-acc {
  display: grid;
  gap: 28px;
  max-width: 520px;
  margin: 0 auto;
}
</style>
