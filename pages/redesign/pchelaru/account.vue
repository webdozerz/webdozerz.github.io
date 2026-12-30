<script lang="ts" setup>
import KlPhone from '~/components/redesign/pchelaru/KlPhone.vue'
import { klPath } from '~/utils/pchelaru'

useSeoMeta({ title: 'Личный кабинет | Пасека Калёнова, концепт редизайна' })
const modes = ['Вход', 'Регистрация', 'Забыли пароль']
const mode = ref(0)
const phone = ref('')
const done = ref(false)
const set = (i: number) => {
  mode.value = i
  done.value = false
}
</script>

<template>
  <div class="kl-wrap kl-page">
    <div class="kl-page__head"><h1 class="kl-h1">Личный кабинет</h1></div>
    <div class="kl-acc">
      <div class="kl-seg" role="group" aria-label="Действие">
        <button v-for="(m, i) in modes" :key="m" type="button" :class="{ on: mode === i }" :aria-pressed="mode === i" @click="set(i)">{{ m }}</button>
      </div>
      <p v-if="done" role="status">Это концепт: кабинет не подключён, данные никуда не ушли.</p>
      <form v-else class="kl-form" @submit.prevent="done = true">
        <label><span>E-mail</span><input type="email" autocomplete="off" required /></label>
        <template v-if="mode !== 2">
          <label><span>Пароль</span><input type="password" autocomplete="off" required /></label>
        </template>
        <template v-if="mode === 1">
          <label><span>Пароль ещё раз</span><input type="password" autocomplete="off" required /></label>
          <label><span>Имя</span><input type="text" required /></label>
          <label><span>Название компании</span><input type="text" required /></label>
          <label><span>Телефон, необязательно</span><KlPhone v-model="phone" /></label>
          <label><span>Примечание, необязательно</span><textarea rows="3" /></label>
        </template>
        <button type="submit" class="kl-btn kl-btn--main">{{ ['Войти', 'Зарегистрироваться', 'Восстановить пароль'][mode] }}</button>
        <p v-if="mode === 1" class="kl-form__note">Регистрируясь, вы даёте <NuxtLink :to="klPath('/policy')">согласие на обработку персональных данных</NuxtLink>.</p>
      </form>
    </div>
  </div>
</template>

<style lang="scss">
.kl .kl-acc {
  display: grid;
  gap: 28px;
  max-width: 520px;
}
</style>
