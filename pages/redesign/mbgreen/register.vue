<script lang="ts" setup>
// Регистрация — поля их /create-account/: имя-отчество, фамилия, почта, телефон, факс, компания, ID компании, ИНН, адрес, город, индекс, страна, регион, пароль
import { mgPath } from '~/utils/mbgreen'
import { useMgShop } from '~/composables/useMbgreen'
import MgPhone from '~/components/redesign/mbgreen/MgPhone.vue'

useSeoMeta({ title: 'Регистрация — Green Mebel | Концепт редизайна' })
const shop = useMgShop()
const router = useRouter()
const f = reactive({
  first: '',
  last: '',
  email: '',
  phone: '',
  fax: '',
  company: '',
  companyId: '',
  inn: '',
  addr: '',
  addr2: '',
  city: '',
  zip: '',
  country: 'Россия',
  region: 'Москва',
  pass: '',
  pass2: '',
  agree: false,
})
const err = ref('')
const submit = () => {
  const miss = (
    [
      [f.first, 'имя'],
      [f.last, 'фамилию'],
      [f.email, 'почту'],
      [f.addr, 'адрес'],
      [f.city, 'город'],
      [f.zip, 'индекс'],
    ] as [string, string][]
  )
    .filter(([v]) => !v.trim())
    .map(([, n]) => n)
  if (f.phone.replace(/\D/g, '').length < 11) miss.push('телефон')
  if (miss.length) return (err.value = `Заполните: ${miss.join(', ')}`)
  if (!/.+@.+\..+/.test(f.email)) return (err.value = 'Проверьте адрес почты')
  if (f.pass.length < 4) return (err.value = 'Пароль — от 4 символов')
  if (f.pass !== f.pass2) return (err.value = 'Пароли не совпадают')
  if (!f.agree) return (err.value = 'Отметьте согласие на обработку персональных данных')
  shop.login(`${f.first} ${f.last}`.trim(), f.email)
  router.push(mgPath('/account'))
}
</script>

<template>
  <div class="mg-page mg-wrap">
    <nav class="mg-crumbs" aria-label="Навигация">
      <NuxtLink :to="mgPath()">Главная</NuxtLink>
      <span>Регистрация</span>
    </nav>
    <div class="mg-page__head">
      <h1>Регистрация</h1>
      <p>Уже покупали у нас? <NuxtLink :to="mgPath('/login')" class="mg-link">Войдите</NuxtLink>.</p>
    </div>
    <form class="mg-form mg-reg" novalidate @submit.prevent="submit">
      <fieldset>
        <legend>Контакты</legend>
        <div class="mg-form__grid">
          <label class="mg-field"><span>Имя, отчество *</span><input v-model="f.first" type="text" autocomplete="given-name" /></label>
          <label class="mg-field"><span>Фамилия *</span><input v-model="f.last" type="text" autocomplete="family-name" /></label>
          <label class="mg-field"><span>E-Mail *</span><input v-model="f.email" type="email" autocomplete="email" /></label>
          <label class="mg-field"><span>Телефон *</span><MgPhone v-model="f.phone" /></label>
          <label class="mg-field"><span>Факс</span><input v-model="f.fax" type="tel" /></label>
        </div>
      </fieldset>
      <fieldset>
        <legend>Компания</legend>
        <div class="mg-form__grid">
          <label class="mg-field"><span>Компания</span><input v-model="f.company" type="text" autocomplete="organization" /></label>
          <label class="mg-field"><span>ID компании</span><input v-model="f.companyId" type="text" /></label>
          <label class="mg-field"><span>ИНН</span><input v-model="f.inn" type="text" inputmode="numeric" /></label>
        </div>
      </fieldset>
      <fieldset>
        <legend>Адрес</legend>
        <div class="mg-form__grid">
          <label class="mg-field"><span>Адрес *</span><input v-model="f.addr" type="text" autocomplete="address-line1" /></label>
          <label class="mg-field"><span>Адрес 2</span><input v-model="f.addr2" type="text" autocomplete="address-line2" /></label>
          <label class="mg-field"><span>Город *</span><input v-model="f.city" type="text" autocomplete="address-level2" /></label>
          <label class="mg-field"><span>Индекс *</span><input v-model="f.zip" type="text" inputmode="numeric" autocomplete="postal-code" /></label>
          <label class="mg-field">
            <span>Страна *</span>
            <select v-model="f.country"><option>Россия</option><option>Беларусь</option><option>Казахстан</option></select>
          </label>
          <label class="mg-field">
            <span>Регион *</span>
            <select v-model="f.region">
              <option>Москва</option>
              <option>Московская область</option>
              <option>Санкт-Петербург</option>
              <option>Другой регион</option>
            </select>
          </label>
        </div>
      </fieldset>
      <fieldset>
        <legend>Пароль</legend>
        <div class="mg-form__grid">
          <label class="mg-field"><span>Пароль *</span><input v-model="f.pass" type="password" autocomplete="new-password" /></label>
          <label class="mg-field"><span>Повторите пароль *</span><input v-model="f.pass2" type="password" autocomplete="new-password" /></label>
        </div>
      </fieldset>
      <label class="mg-check">
        <input v-model="f.agree" type="checkbox" required />
        <span>Согласен(-на) на <NuxtLink :to="mgPath('/consent')">обработку персональных данных</NuxtLink></span>
      </label>
      <p v-if="err" class="mg-form__err">{{ err }}</p>
      <button type="submit" class="mg-btn mg-btn--main mg-reg__submit">Зарегистрироваться</button>
    </form>
  </div>
</template>
