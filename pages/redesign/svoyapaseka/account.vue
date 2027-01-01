<script lang="ts" setup>
import PzForm from '~/components/redesign/svoyapaseka/PzForm.vue'

useSeoMeta({ title: 'Личный кабинет | Пасека Здоровья Букиных, концепт' })
const tab = ref<'in' | 'new' | 'lost'>('in')
const mail = { k: 'mail', l: 'E-mail', t: 'email' as const, req: true }
const pass = { k: 'pass', l: 'Пароль', t: 'password' as const, req: true }
const forms = {
  in: { h: 'Вход', f: [mail, pass], b: 'Войти', d: 'Вход выполнен.' },
  new: { h: 'Регистрация', f: [{ k: 'name', l: 'Имя', req: true }, mail, { k: 'tel', l: 'Телефон', t: 'tel' as const, req: true }, pass, { ...pass, k: 'pass2', l: 'Пароль ещё раз' }], b: 'Зарегистрироваться', d: 'Учётная запись создана.' },
  lost: { h: 'Забыли пароль?', f: [mail], b: 'Прислать ссылку', d: 'Ссылка для смены пароля отправлена на почту.' },
}
</script>

<template>
  <div class="pz-wrap pz-page">
    <div class="pz-account">
      <h1 class="pz-h1">{{ forms[tab].h }}</h1>
      <div class="pz-pills">
        <button type="button" :class="{ on: tab === 'in' }" @click="tab = 'in'">Вход</button>
        <button type="button" :class="{ on: tab === 'new' }" @click="tab = 'new'">Регистрация</button>
        <button type="button" :class="{ on: tab === 'lost' }" @click="tab = 'lost'">Забыли пароль?</button>
      </div>
      <PzForm :key="tab" :fields="forms[tab].f" :button="forms[tab].b" :done="forms[tab].d" />
      <p class="pz-muted pz-account__note">Заказать можно и без регистрации. Если последний раз заказывали больше года назад, зарегистрируйтесь снова.</p>
    </div>
  </div>
</template>

<style lang="scss">
.pz .pz-account {
  max-width: 520px;
  h1 {
    margin-bottom: 28px;
  }
}
.pz .pz-account__note {
  margin-top: 28px;
}
</style>
