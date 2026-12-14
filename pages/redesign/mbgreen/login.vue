<script lang="ts" setup>
// Вход и «Забыли пароль?» — поля их страниц /login/ и /forgot-password/
import { mgPath } from '~/utils/mbgreen'
import { useMgShop } from '~/composables/useMbgreen'
import MgIcon from '~/components/redesign/mbgreen/MgIcon.vue'

useSeoMeta({ title: 'Вход — Green Mebel | Концепт редизайна' })
const route = useRoute()
const router = useRouter()
const shop = useMgShop()
const mode = computed(() => (route.query.mode === 'forgot' ? 'forgot' : 'login'))
const email = ref('')
const pass = ref('')
const err = ref('')
const sent = ref(false)
watch(mode, () => {
  err.value = ''
  sent.value = false
})
const login = () => {
  if (!/.+@.+\..+/.test(email.value)) return (err.value = 'Проверьте адрес почты')
  if (pass.value.length < 4) return (err.value = 'Введите пароль')
  shop.login('', email.value)
  router.push(mgPath('/account'))
}
const forgot = () => {
  if (!/.+@.+\..+/.test(email.value)) return (err.value = 'Проверьте адрес почты')
  err.value = ''
  sent.value = true
}
</script>

<template>
  <div class="mg-page mg-wrap">
    <nav class="mg-crumbs" aria-label="Навигация">
      <NuxtLink :to="mgPath()">Главная</NuxtLink>
      <span>{{ mode === 'forgot' ? 'Восстановление пароля' : 'Вход' }}</span>
    </nav>
    <div class="mg-auth">
      <div class="mg-auth__box">
        <template v-if="mode === 'login'">
          <h1>Вход в личный кабинет</h1>
          <form class="mg-form" novalidate @submit.prevent="login">
            <label class="mg-field"><span>E-Mail</span><input v-model="email" type="email" autocomplete="email" /></label>
            <label class="mg-field"><span>Пароль</span><input v-model="pass" type="password" autocomplete="current-password" /></label>
            <p v-if="err" class="mg-form__err">{{ err }}</p>
            <button type="submit" class="mg-btn mg-btn--main mg-btn--wide">Войти</button>
            <NuxtLink :to="mgPath('/login?mode=forgot')" class="mg-link">Забыли пароль?</NuxtLink>
          </form>
        </template>
        <template v-else-if="!sent">
          <h1>Забыли пароль?</h1>
          <p class="mg-auth__lead">Введите почту, указанную при регистрации, — пришлём новый пароль.</p>
          <form class="mg-form" novalidate @submit.prevent="forgot">
            <label class="mg-field"><span>E-Mail</span><input v-model="email" type="email" autocomplete="email" /></label>
            <p v-if="err" class="mg-form__err">{{ err }}</p>
            <button type="submit" class="mg-btn mg-btn--main mg-btn--wide">Отправить</button>
            <NuxtLink :to="mgPath('/login')" class="mg-link">Вернуться ко входу</NuxtLink>
          </form>
        </template>
        <div v-else class="mg-done">
          <MgIcon name="check" />
          <h2>Письмо отправлено</h2>
          <p>Новый пароль придёт на {{ email }}. Это демо: письмо не отправлено.</p>
          <NuxtLink :to="mgPath('/login')" class="mg-btn mg-btn--line">Ко входу</NuxtLink>
        </div>
      </div>
      <div class="mg-auth__side">
        <h2>Новый покупатель</h2>
        <p>Регистрация нужна, чтобы видеть историю заказов и не вводить адрес заново. Заказать можно и без неё.</p>
        <NuxtLink :to="mgPath('/register')" class="mg-btn mg-btn--line">Зарегистрироваться</NuxtLink>
      </div>
    </div>
  </div>
</template>
