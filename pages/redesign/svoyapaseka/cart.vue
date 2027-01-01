<script lang="ts" setup>
import PzIcon from '~/components/redesign/svoyapaseka/PzIcon.vue'
import PzQty from '~/components/redesign/svoyapaseka/PzQty.vue'
import PzForm from '~/components/redesign/svoyapaseka/PzForm.vue'

useSeoMeta({ title: 'Корзина | Пасека Здоровья Букиных, концепт' })
const { lines, total, set, clear, city, dialog } = usePz()
const ship = ref('courier')
const km = ref(300)
const pay = ref('cash')
const coupon = ref('')
const couponMsg = ref('')
const order = ref('')
watch(city, (c) => (ship.value = c === 'Москва' ? 'courier' : 'post'), { immediate: true })
const ships = computed(() => pzShips.filter((s) => city.value === 'Москва' || ['post', 'tk', 'pickup'].includes(s.id)))
const pays = computed(() => [
  { id: 'cash', n: 'Наличными курьеру', off: ['post', 'tk'].includes(ship.value) },
  { id: 'card', n: 'Банковской картой', off: false },
  { id: 'bill', n: 'По счёту, для юридических лиц', off: false },
  { id: 'sber', n: 'Через Сбербанк', off: false },
])
watch(ship, () => pays.value.find((p) => p.id === pay.value)?.off && (pay.value = 'card'))
const cost = computed<number | null>(() => (ship.value === 'courier' ? pzCourier(total.value) : ship.value === 'mkad' ? km.value : ship.value === 'pickup' ? 0 : null))
const costText = computed(() => (cost.value === null ? (ship.value === 'post' ? '200–900 ₽' : 'по тарифу компании') : cost.value ? pzRub(cost.value) : 'бесплатно'))
const small = computed(() => total.value < PZ_MIN)
const left = computed(() => (total.value > 1000 ? { n: PZ_FREE - total.value, t: 'бесплатной доставки' } : { n: 1001 - total.value, t: 'доставки за 250 ₽' }))
const address = computed(() => ship.value !== 'pickup')
const fields = computed(() => [
  { k: 'name', l: 'Имя', req: true },
  { k: 'tel', l: 'Телефон', t: 'tel' as const, req: true },
  { k: 'mail', l: 'E-mail', t: 'email' as const },
  ...(address.value ? [{ k: 'street', l: 'Улица, дом, строение', req: true }, { k: 'flat', l: 'Квартира, подъезд, этаж' }] : []),
  { k: 'note', l: 'Комментарий к заказу', t: 'area' as const },
])
const send = () => {
  order.value = `${lines.value.length} ${pzPlural(lines.value.length, 'позиция', 'позиции', 'позиций')} на ${pzRub(total.value)}`
  clear()
  window.scrollTo({ top: 0 })
}
</script>

<template>
  <div class="pz-wrap pz-page">
    <ClientOnly>
      <div v-if="order" class="pz-page__head">
        <h1 class="pz-h1">Заказ оформлен</h1>
        <p class="pz-lead">{{ order }}. Это демо: заказ никуда не отправлен. На настоящем сайте мы позвоним, чтобы согласовать время доставки.</p>
        <p class="pz-cart__back"><NuxtLink :to="pzPath('/catalog')" class="pz-btn pz-btn--main">Вернуться к товарам</NuxtLink></p>
      </div>
      <div v-else-if="!lines.length" class="pz-page__head">
        <h1 class="pz-h1">В корзине пусто</h1>
        <p class="pz-lead">Начните с мёда: у каждого сорта сразу видны вес и цена.</p>
        <p class="pz-cart__back"><NuxtLink :to="pzPath('/catalog/med')" class="pz-btn pz-btn--main">Выбрать мёд</NuxtLink></p>
      </div>
      <template v-else>
        <header class="pz-page__head"><h1 class="pz-h1">Корзина</h1></header>
        <div class="pz-two pz-cart">
          <div>
            <ul class="pz-cart__list">
              <li v-for="l in lines" :key="l.key">
                <NuxtLink :to="pzPath(`/product/${l.p.id}`)" class="pz-cart__pic"><img :src="pzPhoto(l.p)" alt="" width="96" height="96" /></NuxtLink>
                <div class="pz-cart__name"><NuxtLink :to="pzPath(`/product/${l.p.id}`)">{{ l.p.n }}</NuxtLink><span>{{ [l.opt, pzRub(l.price)].filter(Boolean).join(', ') }}</span></div>
                <PzQty :model-value="l.n" @update:model-value="(n: number) => set(l.key, n)" />
                <b>{{ pzRub(l.price * l.n) }}</b>
                <button type="button" class="pz-round" :aria-label="`Убрать: ${l.p.n}`" @click="set(l.key, 0)"><PzIcon name="close" /></button>
              </li>
            </ul>

            <section class="pz-cart__step">
              <h2 class="pz-h3">Доставка</h2>
              <p class="pz-muted">Ваш город: <button type="button" class="pz-link" @click="dialog = { kind: 'city' }">{{ city }}</button></p>
              <div class="pz-opts">
                <label v-for="s in ships" :key="s.id" :class="{ on: ship === s.id }"><input v-model="ship" type="radio" name="ship" :value="s.id" /><span>{{ s.n }}<small>{{ s.note }}</small></span></label>
              </div>
              <div v-if="ship === 'mkad'" class="pz-pills pz-cart__km">
                <button v-for="x in [[300, 'до 5 км'], [350, 'до 10 км'], [400, 'до 15 км']]" :key="x[0]" type="button" :class="{ on: km === x[0] }" @click="km = +x[0]">{{ x[1] }}, {{ x[0] }} ₽</button>
              </div>
            </section>

            <section class="pz-cart__step">
              <h2 class="pz-h3">Оплата</h2>
              <div class="pz-opts pz-opts--two">
                <label v-for="x in pays" :key="x.id" :class="{ on: pay === x.id, off: x.off }"><input v-model="pay" type="radio" name="pay" :value="x.id" :disabled="x.off" /><span>{{ x.n }}</span></label>
              </div>
            </section>

            <section class="pz-cart__step">
              <h2 class="pz-h3">Получатель</h2>
              <p class="pz-muted">Регистрация не нужна. Уже есть учётная запись? <NuxtLink :to="pzPath('/account')" class="pz-link">Войти</NuxtLink></p>
              <p v-if="small" class="pz-cart__min">Минимальный заказ {{ pzRub(PZ_MIN) }}, добавьте ещё на {{ pzRub(PZ_MIN - total) }}.</p>
              <PzForm v-else :key="ship" :fields="fields" button="Подтвердить заказ" done="Заказ принят." @sent="send" />
            </section>
          </div>

          <aside class="pz-panel pz-cart__sum">
            <dl>
              <div><dt>Товары</dt><dd>{{ pzRub(total) }}</dd></div>
              <div><dt>Доставка</dt><dd>{{ costText }}</dd></div>
              <div class="pz-cart__total"><dt>Итого</dt><dd>{{ pzRub(total + (cost ?? 0)) }}</dd></div>
            </dl>
            <p v-if="ship === 'courier' && left.n > 0" class="pz-cart__left">Ещё {{ pzRub(left.n) }} до {{ left.t }}</p>
            <form class="pz-ship__zip" @submit.prevent="couponMsg = coupon.trim() ? 'В концепте купоны не проверяются' : 'Введите код купона'">
              <input v-model="coupon" placeholder="Код купона" aria-label="Код купона" /><button type="submit" class="pz-btn pz-btn--soft pz-cart__coupon">Применить</button>
            </form>
            <p v-if="couponMsg" class="pz-muted">{{ couponMsg }}</p>
            <p><button type="button" class="pz-link" @click="dialog = { kind: 'one', id: '', i: 0 }">Купить в один клик</button></p>
            <p><button type="button" class="pz-link" @click="clear">Очистить корзину</button></p>
          </aside>
        </div>
      </template>
      <template #fallback><header class="pz-page__head"><h1 class="pz-h1">Корзина</h1></header></template>
    </ClientOnly>
  </div>
</template>

<style lang="scss">
.pz .pz-cart__back {
  margin-top: 32px;
}
.pz .pz-cart__list li {
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr) auto 96px 44px;
  gap: 20px;
  align-items: center;
  padding: 12px 0;
  > b {
    font-size: 20px;
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
}
.pz .pz-cart__pic {
  border-radius: 18px;
  background: var(--pz-pale);
  padding: 8px;
  img {
    aspect-ratio: 1;
    object-fit: contain;
    mix-blend-mode: multiply;
  }
}
.pz .pz-cart__name {
  display: grid;
  gap: 4px;
  a {
    font-size: 19px;
    line-height: 1.25;
    text-decoration: none;
  }
  span {
    color: var(--pz-muted);
  }
}
.pz .pz-cart__step {
  margin-top: 64px;
  > .pz-muted {
    margin-top: 8px;
  }
  .pz-formbox,
  .pz-opts {
    margin-top: 24px;
  }
}
.pz .pz-cart__km {
  margin: 12px 0 0;
}
.pz .pz-cart__min {
  margin-top: 16px;
  font-size: 20px;
}
.pz .pz-opts {
  display: grid;
  gap: 8px;
  label {
    display: flex;
    gap: 14px;
    align-items: start;
    padding: 16px 20px;
    border: 1px solid var(--pz-line);
    border-radius: 20px;
    cursor: pointer;
    &.on {
      border-color: var(--pz-main);
      box-shadow: inset 0 0 0 1px var(--pz-main);
    }
    &.off {
      opacity: 0.45;
      cursor: default;
    }
  }
  input {
    flex: none;
    width: 20px;
    height: 20px;
    margin: 3px 0 0;
    accent-color: var(--pz-main);
  }
  small {
    display: block;
    font-size: 16px;
    color: var(--pz-muted);
  }
}
.pz .pz-opts--two {
  grid-template-columns: 1fr 1fr;
}
.pz .pz-cart__sum {
  position: sticky;
  top: 100px;
  dl > div {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    padding: 7px 0;
  }
  dd {
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
  .pz-cart__total {
    margin-top: 8px;
    font-size: 28px;
    font-weight: 500;
  }
  > p {
    margin-top: 12px;
  }
  .pz-cart__left {
    color: var(--pz-main);
  }
  .pz-cart__coupon {
    background: #fff;
    padding: 0 20px;
  }
}
@media (max-width: 989px) {
  .pz .pz-cart__sum {
    position: static;
    order: -1;
  }
}
@media (max-width: 768px) {
  .pz .pz-cart .pz-cart__sum {
    order: 0;
  }
  .pz .pz-cart__list li {
    grid-template-columns: 76px minmax(0, 1fr) 44px;
    gap: 10px 14px;
    padding: 16px 0;
    .pz-cart__pic {
      grid-row: span 2;
      align-self: start;
    }
    .pz-round {
      grid-column: 3;
      grid-row: 1;
    }
    .pz-qty {
      grid-column: 2;
      grid-row: 2;
      justify-self: start;
      height: 44px;
      grid-template-columns: 40px 32px 40px;
    }
    > b {
      grid-column: 2 / -1;
      grid-row: 2;
      align-self: center;
      justify-self: end;
    }
  }
  .pz .pz-opts--two {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
