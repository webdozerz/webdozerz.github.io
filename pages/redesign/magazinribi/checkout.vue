<script lang="ts" setup>
import { RL_MIN, rlPath, rlQtyText, rlRub, rlShort } from '~/utils/magazinribi'
import { useRlShop } from '~/composables/useMagazinribi'
import RlPhone from '~/components/redesign/magazinribi/RlPhone.vue'
import RlIcon from '~/components/redesign/magazinribi/RlIcon.vue'

useSeoMeta({ title: 'Оформление заявки — Рыбная Лавка | Концепт редизайна' })
const shop = useRlShop()
onMounted(() => shop.persist())

// Поля — как у оригинала: имя, телефон, почта обязательны; адрес и комментарий — по желанию; согласие галочкой
const f = reactive({ name: '', phone: '', mail: '', address: '', comment: '', site: '', agree: false })
const err = ref('')
const done = ref('')
const send = () => {
  err.value = ''
  if (f.name.trim().length < 2) err.value = 'Укажите имя'
  else if (f.phone.replace(/\D/g, '').length < 11) err.value = 'Укажите телефон полностью'
  else if (!/^\S+@\S+\.\S+$/.test(f.mail)) err.value = 'Укажите электронную почту'
  else if (!f.agree) err.value = 'Нужно согласие на обработку персональных данных'
  if (err.value) return
  done.value = String(Math.floor(10000 + Math.random() * 89999))
  shop.clear()
  if (import.meta.client) window.scrollTo({ top: 0 })
}
</script>

<template>
  <div class="rl-wrap rl-check-p">
    <nav class="rl-crumbs" aria-label="Хлебные крошки">
      <NuxtLink :to="rlPath()">Главная</NuxtLink><span>›</span>
      <NuxtLink :to="rlPath('/cart')">Корзина</NuxtLink><span>›</span>
      <span aria-current="page">Оформление</span>
    </nav>

    <div v-if="done" class="rl-empty rl-check-p__done">
      <RlIcon name="check" />
      <b>Заявка № {{ done }} принята</b>
      <p>Оператор свяжется с вами для подтверждения заказа и условий доставки. Это демо, заявка никуда не отправлена.</p>
      <NuxtLink :to="rlPath()" class="rl-btn rl-btn--main">На главную</NuxtLink>
    </div>

    <template v-else>
      <h1 class="rl-title">Оформление заявки</h1>
      <p class="rl-lead">Регистрация не нужна. Оператор позвонит, подтвердит вес, сумму, адрес и день доставки. Оплата при получении.</p>

      <div v-if="!shop.lines.value.length" class="rl-empty">
        <b>Корзина пуста</b>
        <NuxtLink :to="rlPath('/catalog')" class="rl-btn rl-btn--main">Открыть каталог</NuxtLink>
      </div>

      <div v-else class="rl-check-p__layout">
        <form class="rl-form rl-check-p__form" novalidate @submit.prevent="send">
          <div class="rl-check-p__two">
            <label class="rl-field"><span>Имя <i>*</i></span><input v-model="f.name" type="text" autocomplete="name" maxlength="150" required /></label>
            <label class="rl-field"><span>Телефон <i>*</i></span><RlPhone v-model="f.phone" required /></label>
          </div>
          <label class="rl-field"><span>Электронная почта <i>*</i></span><input v-model="f.mail" type="email" autocomplete="email" required /></label>
          <label class="rl-field">
            Адрес доставки
            <input v-model="f.address" type="text" autocomplete="street-address" placeholder="Город, улица, дом, квартира" />
            <small>Условия и стоимость доставки подтвердит менеджер</small>
          </label>
          <label class="rl-field">Комментарий<textarea v-model="f.comment" maxlength="2000" placeholder="Удобное время звонка, этаж, домофон" /></label>
          <label class="rl-trap" aria-hidden="true">Сайт (оставьте поле пустым)<input v-model="f.site" type="text" tabindex="-1" autocomplete="off" /></label>
          <label class="rl-check">
            <input v-model="f.agree" type="checkbox" required />
            <span>
              Даю ООО «Сальма» согласие на обработку персональных данных для оформления заказа. С
              <NuxtLink :to="rlPath('/privacy')">Политикой конфиденциальности</NuxtLink> ознакомлен(а).
            </span>
          </label>
          <p v-if="err" class="rl-check-p__err" role="alert">{{ err }}</p>
          <button type="submit" class="rl-btn rl-btn--main rl-check-p__send">Отправить заявку</button>
        </form>

        <aside class="rl-sum" aria-label="Состав заявки">
          <h2>В заявке</h2>
          <ul class="rl-check-p__lines">
            <li v-for="l in shop.lines.value" :key="l.p.id">
              <span>{{ rlShort(l.p.n, 60) }}<small>{{ rlQtyText(l.p, l.n) }}</small></span>
              <b>{{ rlRub(l.sum) }}</b>
            </li>
          </ul>
          <dl class="rl-sum__rows">
            <div><dt>Предварительно</dt><dd>{{ rlRub(shop.total.value, true) }}</dd></div>
            <div><dt>Доставка по тарифу</dt><dd>{{ shop.fee.value ? rlRub(shop.fee.value) : 'бесплатно' }}</dd></div>
          </dl>
          <p v-if="shop.lack.value > 0" class="rl-sum__msg is-warn">Минимальный заказ {{ rlRub(RL_MIN) }}, не хватает {{ rlRub(shop.lack.value) }}</p>
          <NuxtLink :to="rlPath('/cart')" class="rl-btn rl-btn--line rl-sum__go">Изменить корзину</NuxtLink>
        </aside>
      </div>
    </template>
  </div>
</template>

<style lang="scss">
.rl .rl-check-p {
  &__layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 380px;
    gap: 32px;
    align-items: start;
    margin-top: 24px;
  }
  &__form {
    max-width: 680px;
  }
  &__two {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    align-items: start;
  }
  &__err {
    color: var(--rl-coral-dark);
    font-weight: 500;
  }
  &__send {
    justify-self: start;
    min-width: 240px;
    min-height: 50px;
  }
  ul.rl-check-p__lines {
    display: grid;
    gap: 10px;
    margin: 14px 0 16px;
    padding: 0 0 14px;
    list-style: none;
    border-bottom: 1px solid #d6dbea;
    li {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      font-size: 14px;
    }
    span {
      display: grid;
    }
    small {
      color: var(--rl-muted);
    }
    b {
      white-space: nowrap;
    }
  }
  &__done {
    margin-top: 24px;
    display: grid;
    justify-items: center;
    gap: 6px;
    > .rl-icon {
      width: 44px;
      height: 44px;
      color: var(--rl-green);
    }
    b {
      font-size: 22px;
    }
  }
}
@media (max-width: 989px) {
  .rl .rl-check-p__layout {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 576px) {
  .rl .rl-check-p {
    &__two {
      grid-template-columns: minmax(0, 1fr);
    }
    &__send {
      width: 100%;
    }
  }
}
</style>
