<script lang="ts" setup>
import { mgAsset, mgDeliveryCost, mgLiftCost, mgPath, mgRub, mgShipping } from '~/utils/mbgreen'
import { useMgShip, useMgShop } from '~/composables/useMbgreen'
import MgIcon from '~/components/redesign/mbgreen/MgIcon.vue'
import MgPhone from '~/components/redesign/mbgreen/MgPhone.vue'

useSeoMeta({ title: 'Оформление заказа — Green Mebel | Концепт редизайна' })
const shop = useMgShop()
const ship = useMgShip()
onMounted(() => {
  shop.persist()
  if (shop.user.value) {
    const [first, ...rest] = shop.user.value.name.split(' ')
    f.first ||= first ?? ''
    f.last ||= rest.join(' ')
    f.email ||= shop.user.value.email
  }
})

// Поля их оформления (OpenCart, гость): имя-отчество, фамилия, почта, телефон, факс, компания, код компании, адрес, город, индекс, страна, регион
const who = ref<'guest' | 'login'>('guest')
const f = reactive({
  first: '',
  last: '',
  email: '',
  phone: '',
  fax: '',
  company: '',
  inn: '',
  addr: '',
  city: 'Москва',
  zip: '',
  country: 'Россия',
  region: 'Москва',
  same: true,
  addr2: '',
  city2: '',
  pay: 'cod',
  comment: '',
  agree: false,
})
const regions = ['Москва', 'Московская область', 'Санкт-Петербург', 'Ленинградская область', 'Другой регион']
const loginEmail = ref('')
const loginPass = ref('')
const loginErr = ref('')
const doLogin = () => {
  if (!/.+@.+\..+/.test(loginEmail.value) || loginPass.value.length < 4) return (loginErr.value = 'Проверьте почту и пароль')
  shop.login('', loginEmail.value)
  f.email = loginEmail.value
  who.value = 'guest'
  loginErr.value = ''
}

const beds = computed(() => shop.lines.value.filter((l) => l.p.sec === 'krovati').map((l) => ({ tiers: l.p.tiers, n: l.n })))
const delivery = computed(() => (ship.value.method === 'moscow' ? mgDeliveryCost(ship.value.km) : 0))
const lift = computed(() => (ship.value.method === 'moscow' && ship.value.lift !== 'none' ? mgLiftCost(beds.value, ship.value.floor, ship.value.lift === 'lift') : 0))
const total = computed(() => shop.total.value + delivery.value + lift.value)

const err = ref('')
const done = ref<{ n: number; sum: number; name: string } | null>(null)
const submit = () => {
  const need: [string, string][] = [
    [f.first, 'имя'],
    [f.last, 'фамилию'],
    [f.email, 'почту'],
    [f.addr, 'адрес'],
    [f.city, 'город'],
  ]
  const miss = need.filter(([v]) => !String(v).trim()).map(([, n]) => n)
  if (f.phone.replace(/\D/g, '').length < 11) miss.push('телефон')
  if (miss.length) return (err.value = `Заполните: ${miss.join(', ')}`)
  if (!/.+@.+\..+/.test(f.email)) return (err.value = 'Проверьте адрес почты')
  if (!f.agree) return (err.value = 'Отметьте согласие с условиями')
  err.value = ''
  done.value = { n: 10000 + Math.floor(Math.random() * 9000), sum: total.value, name: f.first }
  shop.clear()
  if (import.meta.client) window.scrollTo({ top: 0 })
}
</script>

<template>
  <div class="mg-page mg-wrap">
    <nav class="mg-crumbs" aria-label="Навигация">
      <NuxtLink :to="mgPath()">Главная</NuxtLink>
      <span><NuxtLink :to="mgPath('/cart')">Корзина</NuxtLink></span>
      <span>Оформление заказа</span>
    </nav>
    <div class="mg-page__head">
      <h1>Оформление заказа</h1>
    </div>

    <div v-if="done" class="mg-empty">
      <div class="mg-done">
        <MgIcon name="check" />
        <h2>Спасибо, {{ done.name }}! Заказ № {{ done.n }} принят</h2>
        <p>Сумма {{ mgRub(done.sum) }}. Менеджер позвонит, чтобы подтвердить заказ и время доставки. Это демо: заказ никуда не отправлен.</p>
        <NuxtLink :to="mgPath()" class="mg-btn mg-btn--main">На главную</NuxtLink>
      </div>
    </div>

    <div v-else-if="!shop.lines.value.length" class="mg-empty">
      <h2>Корзина пуста</h2>
      <p>Добавьте товары, чтобы оформить заказ.</p>
      <NuxtLink :to="mgPath('/catalog/krovati')" class="mg-btn mg-btn--main">Перейти в каталог</NuxtLink>
    </div>

    <div v-else class="mg-co">
      <form class="mg-co__form" novalidate @submit.prevent="submit">
        <section class="mg-co__block">
          <div class="mg-co__title">
            <h2>Покупатель</h2>
            <div v-if="!shop.user.value" class="mg-seg">
              <button type="button" :class="{ 'is-on': who === 'guest' }" @click="who = 'guest'">Без регистрации</button>
              <button type="button" :class="{ 'is-on': who === 'login' }" @click="who = 'login'">Я покупал раньше</button>
            </div>
          </div>
          <div v-if="who === 'login' && !shop.user.value" class="mg-form">
            <div class="mg-form__grid">
              <label class="mg-field"><span>E-Mail</span><input v-model="loginEmail" type="email" autocomplete="email" /></label>
              <label class="mg-field"><span>Пароль</span><input v-model="loginPass" type="password" autocomplete="current-password" /></label>
            </div>
            <p v-if="loginErr" class="mg-form__err">{{ loginErr }}</p>
            <div class="mg-co__row">
              <button type="button" class="mg-btn mg-btn--main" @click="doLogin">Войти</button>
              <NuxtLink :to="mgPath('/login?mode=forgot')" class="mg-link">Забыли пароль?</NuxtLink>
              <NuxtLink :to="mgPath('/register')" class="mg-link">Регистрация</NuxtLink>
            </div>
          </div>
          <div v-else class="mg-form__grid">
            <label class="mg-field"><span>Имя, отчество *</span><input v-model="f.first" type="text" autocomplete="given-name" /></label>
            <label class="mg-field"><span>Фамилия *</span><input v-model="f.last" type="text" autocomplete="family-name" /></label>
            <label class="mg-field"><span>E-Mail *</span><input v-model="f.email" type="email" autocomplete="email" /></label>
            <label class="mg-field"><span>Телефон *</span><MgPhone v-model="f.phone" /></label>
            <label class="mg-field"><span>Компания</span><input v-model="f.company" type="text" autocomplete="organization" /></label>
            <label class="mg-field"><span>ИНН компании</span><input v-model="f.inn" type="text" inputmode="numeric" /></label>
            <label class="mg-field"><span>Факс</span><input v-model="f.fax" type="tel" /></label>
          </div>
        </section>

        <section class="mg-co__block">
          <h2>Адрес</h2>
          <div class="mg-form__grid">
            <label class="mg-field mg-field--wide"><span>Адрес *</span><input v-model="f.addr" type="text" autocomplete="street-address" placeholder="Улица, дом, квартира или офис" /></label>
            <label class="mg-field"><span>Город *</span><input v-model="f.city" type="text" autocomplete="address-level2" /></label>
            <label class="mg-field"><span>Индекс</span><input v-model="f.zip" type="text" inputmode="numeric" autocomplete="postal-code" /></label>
            <label class="mg-field">
              <span>Страна *</span>
              <select v-model="f.country"><option>Россия</option><option>Беларусь</option><option>Казахстан</option></select>
            </label>
            <label class="mg-field">
              <span>Регион *</span>
              <select v-model="f.region"><option v-for="r in regions" :key="r">{{ r }}</option></select>
            </label>
          </div>
          <label class="mg-check"><input v-model="f.same" type="checkbox" /> <span>Адрес доставки совпадает с адресом плательщика</span></label>
          <div v-if="!f.same" class="mg-form__grid">
            <label class="mg-field mg-field--wide"><span>Адрес доставки</span><input v-model="f.addr2" type="text" /></label>
            <label class="mg-field"><span>Город доставки</span><input v-model="f.city2" type="text" /></label>
          </div>
        </section>

        <section class="mg-co__block">
          <h2>Доставка</h2>
          <div class="mg-ship">
            <label v-for="s in mgShipping" :key="s.id" class="mg-ship__opt" :class="{ 'is-on': ship.method === s.id }">
              <input v-model="ship.method" type="radio" name="co-ship" :value="s.id" />
              <span>
                <b>{{ s.n }}</b>
                <small>{{ s.note }}</small>
              </span>
            </label>
          </div>
          <p v-if="ship.method === 'moscow'" class="mg-form__note">
            Км за МКАД и подъём можно указать в <NuxtLink :to="mgPath('/cart')">корзине</NuxtLink>. Сейчас: {{ ship.km }} км за МКАД,
            {{ ship.lift === 'none' ? 'до подъезда' : ship.lift === 'lift' ? 'подъём на лифте' : `без лифта, ${ship.floor} этаж` }}.
          </p>
        </section>

        <section class="mg-co__block">
          <h2>Оплата</h2>
          <label class="mg-ship__opt is-on">
            <input v-model="f.pay" type="radio" name="co-pay" value="cod" />
            <span>
              <b>Оплата при доставке</b>
              <small v-if="ship.method === 'tk'">Для отправки транспортной компанией нужна 100 % предоплата — менеджер пришлёт счёт.</small>
              <small v-else>Наличными или картой при получении.</small>
            </span>
          </label>
          <label class="mg-field">
            <span>Комментарий к заказу</span>
            <textarea v-model="f.comment" placeholder="Например: хочу оформить рассрочку на 6 месяцев" />
          </label>
        </section>

        <label class="mg-check">
          <input v-model="f.agree" type="checkbox" required />
          <span>
            Я прочитал(-а) <NuxtLink :to="mgPath('/garanty')">условия доставки и возврата</NuxtLink> и согласен(-на) на
            <NuxtLink :to="mgPath('/consent')">обработку персональных данных</NuxtLink>
          </span>
        </label>
        <p v-if="err" class="mg-form__err">{{ err }}</p>
        <button type="submit" class="mg-btn mg-btn--main mg-co__submit">Подтвердить заказ</button>
      </form>

      <aside class="mg-sum">
        <h2>Ваш заказ</h2>
        <ul class="mg-co__items">
          <li v-for="l in shop.lines.value" :key="l.p.id">
            <img :src="mgAsset(l.p.img)" alt="" width="56" height="56" />
            <span>{{ l.p.n }} <small>× {{ l.n }}</small></span>
            <b>{{ mgRub(l.sum) }}</b>
          </li>
        </ul>
        <dl class="mg-sum__rows">
          <div>
            <dt>Товары</dt>
            <dd>{{ mgRub(shop.total.value) }}</dd>
          </div>
          <div>
            <dt>{{ ship.method === 'pickup' ? 'Самовывоз' : 'Доставка' }}</dt>
            <dd>{{ ship.method === 'tk' ? 'при получении' : delivery ? mgRub(delivery) : 'бесплатно' }}</dd>
          </div>
          <div v-if="lift">
            <dt>Подъём</dt>
            <dd>{{ mgRub(lift) }}</dd>
          </div>
          <div class="mg-sum__total">
            <dt>Итого</dt>
            <dd>{{ mgRub(total) }}</dd>
          </div>
        </dl>
      </aside>
    </div>
  </div>
</template>

<style lang="scss">
.mg {
  .mg-co {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 400px;
    gap: 40px;
    align-items: start;
    &__form {
      display: grid;
      gap: 28px;
    }
    &__block {
      display: grid;
      gap: 18px;
      padding-bottom: 32px;
      border-bottom: 1px solid var(--mg-line);
      h2 {
        font-size: 24px;
      }
    }
    &__title {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px 16px;
      flex-wrap: wrap;
    }
    &__row {
      display: flex;
      gap: 20px;
      align-items: center;
      flex-wrap: wrap;
    }
    &__submit {
      justify-self: start;
      min-height: 54px;
      padding: 0 40px;
    }
    ul.mg-co__items {
      display: grid;
      gap: 12px;
      li {
        display: grid;
        grid-template-columns: 56px minmax(0, 1fr) auto;
        gap: 12px;
        align-items: center;
        font-size: 14px;
      }
      img {
        width: 56px;
        height: 56px;
        object-fit: contain;
        background: #fff;
        border-radius: 10px;
        padding: 4px;
      }
      small {
        color: var(--mg-muted);
      }
      b {
        white-space: nowrap;
      }
    }
  }
  @media (max-width: 1199px) {
    .mg-co {
      grid-template-columns: minmax(0, 1fr);
      .mg-sum {
        position: static;
        order: -1;
      }
    }
  }
  @media (max-width: 576px) {
    .mg-co__submit {
      width: 100%;
    }
    .mg-co__title .mg-seg {
      width: 100%;
      button {
        flex: 1;
        padding: 9px 10px;
        font-size: 14px;
      }
    }
  }
}
</style>
