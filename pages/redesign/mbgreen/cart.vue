<script lang="ts" setup>
import { MG_FLOOR, MG_FLOOR3, MG_LIFT, mgAsset, mgDeliveryCost, mgLiftCost, mgPath, mgPerPlace, mgPlural, mgRub, mgShipping, mgTiersText } from '~/utils/mbgreen'
import { useMgShip, useMgShop } from '~/composables/useMbgreen'
import MgIcon from '~/components/redesign/mbgreen/MgIcon.vue'
import MgQty from '~/components/redesign/mbgreen/MgQty.vue'

useSeoMeta({ title: 'Корзина — Green Mebel | Концепт редизайна' })
const shop = useMgShop()
const ship = useMgShip()
onMounted(() => shop.persist())

const beds = computed(() => shop.lines.value.filter((l) => l.p.sec === 'krovati').map((l) => ({ tiers: l.p.tiers, n: l.n })))
const bedCount = computed(() => beds.value.reduce((s, b) => s + b.n, 0))
const delivery = computed(() => (ship.value.method === 'moscow' ? mgDeliveryCost(ship.value.km) : 0))
const lift = computed(() => (ship.value.method === 'moscow' && ship.value.lift !== 'none' ? mgLiftCost(beds.value, ship.value.floor, ship.value.lift === 'lift') : 0))
const total = computed(() => shop.total.value + delivery.value + lift.value)

// Купон и подарочный сертификат — поля их корзины (OpenCart); в демо коды не проверяются
const codeOpen = ref<'' | 'coupon' | 'cert'>('')
const code = ref('')
const codeMsg = ref('')
const applyCode = () => {
  codeMsg.value = code.value.trim() ? `Код «${code.value.trim()}» не найден. В концепте коды не проверяются.` : 'Введите код'
}
const setKm = (e: Event) => {
  ship.value.km = Math.max(0, Math.min(500, Number((e.target as HTMLInputElement).value) || 0))
}
const setFloor = (e: Event) => {
  ship.value.floor = Math.max(1, Math.min(30, Number((e.target as HTMLInputElement).value) || 1))
}
</script>

<template>
  <div class="mg-page mg-wrap">
    <nav class="mg-crumbs" aria-label="Навигация">
      <NuxtLink :to="mgPath()">Главная</NuxtLink>
      <span>Корзина</span>
    </nav>
    <div class="mg-page__head">
      <h1>Корзина</h1>
    </div>

    <div v-if="!shop.lines.value.length" class="mg-empty">
      <h2>В корзине пока пусто</h2>
      <p>Посчитайте кровати на свой хостел на главной или выберите в каталоге.</p>
      <NuxtLink :to="mgPath('/catalog/krovati')" class="mg-btn mg-btn--main">Перейти в каталог</NuxtLink>
    </div>

    <div v-else class="mg-cart">
      <div class="mg-cart__lines">
        <article v-for="l in shop.lines.value" :key="l.p.id" class="mg-line">
          <NuxtLink :to="mgPath(`/product/${l.p.id}`)" class="mg-line__img">
            <img :src="mgAsset(l.p.img)" :alt="l.p.n" width="120" height="120" />
          </NuxtLink>
          <div class="mg-line__name">
            <NuxtLink :to="mgPath(`/product/${l.p.id}`)">{{ l.p.n }}</NuxtLink>
            <span>
              {{ mgRub(l.p.price) }} за шт.<template v-if="l.p.tiers"> · {{ mgTiersText(l.p.tiers) }}</template>
              <template v-if="mgPerPlace(l.p)"> · {{ l.n * l.p.tiers }} мест</template>
            </span>
          </div>
          <div class="mg-line__qty">
            <MgQty :model-value="l.n" :min="0" @update:model-value="(v: number) => shop.set(l.p, v)" />
          </div>
          <b class="mg-line__sum">{{ mgRub(l.sum) }}</b>
          <button type="button" class="mg-line__del" :aria-label="`Удалить ${l.p.n}`" @click="shop.set(l.p, 0)"><MgIcon name="trash" /></button>
        </article>

        <div class="mg-cart__codes">
          <button type="button" class="mg-link" @click="codeOpen = codeOpen === 'coupon' ? '' : 'coupon'">Использовать купон на скидку</button>
          <button type="button" class="mg-link" @click="codeOpen = codeOpen === 'cert' ? '' : 'cert'">Использовать подарочный сертификат</button>
          <form v-if="codeOpen" class="mg-cart__code" @submit.prevent="applyCode">
            <input v-model="code" type="text" :placeholder="codeOpen === 'coupon' ? 'Код купона' : 'Код сертификата'" :aria-label="codeOpen === 'coupon' ? 'Код купона' : 'Код сертификата'" />
            <button type="submit" class="mg-btn mg-btn--line">Применить</button>
          </form>
          <p v-if="codeOpen && codeMsg" class="mg-form__note">{{ codeMsg }}</p>
          <p class="mg-form__note">При оформлении рассрочки скидки и промокоды не применяются.</p>
        </div>
      </div>

      <aside class="mg-sum">
        <h2>Доставка</h2>
        <div class="mg-ship">
          <label v-for="s in mgShipping" :key="s.id" class="mg-ship__opt" :class="{ 'is-on': ship.method === s.id }">
            <input v-model="ship.method" type="radio" name="ship" :value="s.id" />
            <span>
              <b>{{ s.n }}</b>
              <small>{{ s.note }}</small>
            </span>
          </label>
        </div>
        <div v-if="ship.method === 'moscow'" class="mg-ship__calc">
          <label class="mg-field">
            <span>Км за МКАД</span>
            <input :value="ship.km" type="number" min="0" max="500" inputmode="numeric" @input="setKm" />
          </label>
          <label class="mg-field">
            <span>Подъём</span>
            <select v-model="ship.lift">
              <option value="none">До подъезда</option>
              <option value="lift">На лифте</option>
              <option value="stairs">Без лифта</option>
            </select>
          </label>
          <label v-if="ship.lift === 'stairs'" class="mg-field">
            <span>Этаж</span>
            <input :value="ship.floor" type="number" min="1" max="30" inputmode="numeric" @input="setFloor" />
          </label>
          <p class="mg-form__note">
            Подъём: на лифте {{ MG_LIFT }} ₽ за кровать, без лифта {{ MG_FLOOR }} ₽ за этаж (трёхъярусные {{ MG_FLOOR3 }} ₽), считая с первого этажа. Подъём остальных товаров и
            крупные заказы — по договорённости с менеджером.
          </p>
        </div>

        <dl class="mg-sum__rows">
          <div>
            <dt>Товары, {{ shop.count.value }} шт.</dt>
            <dd>{{ mgRub(shop.total.value) }}</dd>
          </div>
          <div v-if="ship.method !== 'tk'">
            <dt>{{ ship.method === 'pickup' ? 'Самовывоз' : 'Доставка' }}</dt>
            <dd>{{ delivery ? mgRub(delivery) : 'бесплатно' }}</dd>
          </div>
          <div v-else>
            <dt>Доставка ТК</dt>
            <dd>при получении</dd>
          </div>
          <div v-if="lift">
            <dt>Подъём, {{ bedCount }} {{ mgPlural(bedCount, 'кровать', 'кровати', 'кроватей') }}</dt>
            <dd>{{ mgRub(lift) }}</dd>
          </div>
          <div class="mg-sum__total">
            <dt>Итого</dt>
            <dd>{{ mgRub(total) }}</dd>
          </div>
        </dl>
        <NuxtLink :to="mgPath('/checkout')" class="mg-btn mg-btn--main mg-btn--wide">Оформить заказ</NuxtLink>
        <NuxtLink :to="mgPath('/catalog/krovati')" class="mg-btn mg-btn--line mg-btn--wide">Продолжить покупки</NuxtLink>
      </aside>
    </div>
  </div>
</template>

<style lang="scss">
.mg {
  .mg-cart {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 400px;
    gap: 40px;
    align-items: start;
    &__lines {
      display: grid;
      align-content: start;
    }
    &__codes {
      display: grid;
      gap: 10px;
      justify-items: start;
      padding-top: 24px;
      button.mg-link {
        border: 0;
        background: none;
        padding: 0;
        cursor: pointer;
        font-size: 15px;
      }
    }
    &__code {
      display: flex;
      gap: 8px;
      width: min(420px, 100%);
      input {
        flex: 1;
        width: 0;
        min-height: 46px;
        border: 1px solid var(--mg-line);
        border-radius: 999px;
        padding: 0 18px;
      }
    }
  }
  .mg-line {
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr) auto 120px 44px;
    grid-template-areas: 'img name qty sum del';
    gap: 20px;
    align-items: center;
    padding: 18px 0;
    border-bottom: 1px solid var(--mg-line);
    &__img {
      grid-area: img;
      width: 96px;
      height: 96px;
      border: 1px solid var(--mg-line);
      border-radius: 16px;
      padding: 6px;
      img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
    }
    &__name {
      grid-area: name;
      display: grid;
      gap: 4px;
      min-width: 0;
      a:hover {
        color: var(--mg-green);
      }
      span {
        font-size: 13px;
        color: var(--mg-muted);
      }
    }
    &__qty {
      grid-area: qty;
    }
    &__sum {
      grid-area: sum;
      text-align: right;
      font-size: 18px;
      font-weight: 700;
      white-space: nowrap;
    }
    &__del {
      grid-area: del;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 0;
      background: none;
      display: grid;
      place-items: center;
      cursor: pointer;
      color: var(--mg-muted);
      &:hover {
        color: #b3261e;
        background: var(--mg-pale);
      }
    }
  }



  @media (max-width: 1199px) {
    .mg-cart {
      grid-template-columns: minmax(0, 1fr);
    }
    .mg-sum {
      position: static;
    }
  }
  @media (max-width: 576px) {
    .mg-line {
      grid-template-columns: 72px minmax(0, 1fr) auto;
      grid-template-areas: 'img name del' 'qty qty sum';
      gap: 12px;
      &__img {
        width: 72px;
        height: 72px;
      }
    }
    .mg-sum {
      padding: 20px;
    }
  }
}
</style>
