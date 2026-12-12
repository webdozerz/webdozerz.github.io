<script lang="ts" setup>
import { RL_MIN, rlPath, rlPerKg, rlPlaces, rlRub, rlShort, rlUnit, rlZones } from '~/utils/magazinribi'
import { useRlShop } from '~/composables/useMagazinribi'
import RlQty from '~/components/redesign/magazinribi/RlQty.vue'
import RlIcon from '~/components/redesign/magazinribi/RlIcon.vue'

useSeoMeta({ title: 'Корзина — Рыбная Лавка | Концепт редизайна' })
const shop = useRlShop()
onMounted(() => shop.persist())
const weighted = computed(() => shop.lines.value.some((l) => l.p.u === 'kg'))
const top = computed(() => shop.zone.value.free * 1.2)
const pos = (v: number) => `${Math.min(100, (v / top.value) * 100)}%`
const setZone = (id: string) => {
  const pl = rlPlaces.find((x) => x.zone === id)!
  shop.setPlace(id === 'msk' ? 'Москва' : pl.n, id)
}
</script>

<template>
  <div class="rl-wrap rl-cartp">
    <nav class="rl-crumbs" aria-label="Хлебные крошки">
      <NuxtLink :to="rlPath()">Главная</NuxtLink><span>›</span><span aria-current="page">Корзина</span>
    </nav>
    <h1 class="rl-title">Корзина</h1>

    <div v-if="!shop.lines.value.length" class="rl-empty rl-cartp__empty">
      <b>Корзина пуста</b>
      <p>Добавьте рыбу, икру или морепродукты из каталога. Минимальный заказ от {{ rlRub(RL_MIN) }}.</p>
      <NuxtLink :to="rlPath('/catalog')" class="rl-btn rl-btn--main">Открыть каталог</NuxtLink>
    </div>

    <div v-else class="rl-cartp__layout">
      <section aria-label="Товары в корзине">
        <ul class="rl-lines">
          <li v-for="l in shop.lines.value" :key="l.p.id" class="rl-line">
            <NuxtLink :to="rlPath(`/product/${l.p.id}`)" class="rl-line__pic"><img :src="l.p.img" :alt="l.p.n" width="96" height="96" /></NuxtLink>
            <div class="rl-line__name">
              <NuxtLink :to="rlPath(`/product/${l.p.id}`)">{{ rlShort(l.p.n, 110) }}</NuxtLink>
              <span>{{ rlRub(l.p.price) }} {{ rlUnit(l.p) }}<template v-if="rlPerKg(l.p)"> · {{ rlPerKg(l.p) }}</template></span>
            </div>
            <RlQty class="rl-line__qty" :model-value="l.n" :p="l.p" @update:model-value="shop.set(l.p, $event)" />
            <b class="rl-line__sum">{{ rlRub(l.sum, true) }}</b>
            <button type="button" class="rl-line__del" :aria-label="`Удалить: ${l.p.n}`" @click="shop.set(l.p, 0)"><RlIcon name="trash" /></button>
          </li>
        </ul>
        <div class="rl-cartp__under">
          <NuxtLink :to="rlPath('/catalog')" class="rl-btn rl-btn--line"><RlIcon name="left" />Продолжить покупки</NuxtLink>
          <button type="button" class="rl-btn rl-btn--line" @click="shop.clear()">Очистить корзину</button>
        </div>
      </section>

      <aside class="rl-sum" aria-label="Итог">
        <h2>Ваш заказ</h2>
        <div class="rl-sum__zones" role="radiogroup" aria-label="Куда доставить">
          <button
            v-for="z in rlZones"
            :key="z.id"
            type="button"
            role="radio"
            :aria-checked="shop.zoneId.value === z.id"
            :class="{ on: shop.zoneId.value === z.id }"
            @click="setZone(z.id)"
          >
            <b>{{ z.id === 'msk' ? 'Москва и юг' : 'Область до 30 км' }}</b>
            <small>{{ z.id === 'msk' ? 'Видное, Щербинка, Подольск, Домодедово' : 'от МКАД' }}</small>
          </button>
        </div>

        <div class="rl-scale" :class="shop.lack.value > 0 ? '' : shop.fee.value ? 'is-ok' : 'is-free'">
          <div class="rl-scale__track">
            <i :style="{ width: pos(shop.total.value) }" />
            <span class="rl-scale__mark" :class="{ done: shop.total.value >= RL_MIN }" :style="{ left: pos(RL_MIN) }"><em>{{ rlRub(RL_MIN) }}</em></span>
            <span class="rl-scale__mark rl-scale__mark--free" :class="{ done: !shop.toFree.value }" :style="{ left: pos(shop.zone.value.free) }"><em>{{ rlRub(shop.zone.value.free) }}</em></span>
          </div>
        </div>

        <dl class="rl-sum__rows">
          <div><dt>Товары</dt><dd>{{ rlRub(shop.total.value, true) }}</dd></div>
          <div>
            <dt>Доставка по тарифу</dt>
            <dd>{{ shop.fee.value ? rlRub(shop.fee.value) : 'бесплатно' }}</dd>
          </div>
        </dl>
        <p v-if="shop.lack.value > 0" class="rl-sum__msg is-warn">До минимальной суммы заказа ещё {{ rlRub(shop.lack.value) }}</p>
        <p v-else class="rl-sum__msg"><RlIcon name="check" />Минимальная сумма заказа достигнута<template v-if="shop.fee.value">. До бесплатной доставки {{ rlRub(shop.toFree.value) }}</template></p>
        <p class="rl-sum__note">
          Сайт не добавляет доставку к сумме: стоимость и день доставки подтвердит оператор.<template v-if="weighted"> Итог по весовым товарам зависит от фактического веса.</template>
        </p>
        <NuxtLink v-if="shop.lack.value <= 0" :to="rlPath('/checkout')" class="rl-btn rl-btn--main rl-sum__go">Оформить заявку<RlIcon name="right" /></NuxtLink>
        <NuxtLink v-else :to="rlPath('/catalog')" class="rl-btn rl-btn--main rl-sum__go">Добавить товары<RlIcon name="right" /></NuxtLink>
      </aside>
    </div>
  </div>
</template>

<style lang="scss">
.rl {
  .rl-cartp {
    &__layout {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 380px;
      gap: 32px;
      align-items: start;
      margin-top: 20px;
    }
    &__empty {
      margin-top: 20px;
    }
    &__under {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 16px;
    }
  }
  ul.rl-lines {
    display: grid;
    margin: 0;
    padding: 0;
    list-style: none;
    border-top: 1px solid var(--rl-line);
  }
  .rl-line {
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr) auto 120px 40px;
    grid-template-areas: 'pic name qty sum del';
    gap: 16px;
    align-items: center;
    padding: 14px 0;
    border-bottom: 1px solid var(--rl-line);
    &__pic {
      grid-area: pic;
      position: relative;
      width: 84px;
      height: 84px;
      border: 1px solid var(--rl-line);
      border-radius: 12px;
      img {
        position: absolute;
        inset: 6px;
        width: calc(100% - 12px);
        height: calc(100% - 12px);
        object-fit: contain;
      }
    }
    &__name {
      grid-area: name;
      display: grid;
      gap: 4px;
      a {
        text-decoration: none;
        font-weight: 500;
        line-height: 1.35;
        &:hover {
          color: var(--rl-navy);
        }
      }
      span {
        font-size: 13px;
        color: var(--rl-muted);
      }
    }
    &__qty {
      grid-area: qty;
      width: 136px;
      justify-content: space-between;
    }
    &__sum {
      grid-area: sum;
      text-align: right;
      font-size: 16px;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    &__del {
      grid-area: del;
      display: grid;
      place-items: center;
      width: 40px;
      height: 40px;
      border: 0;
      border-radius: 12px;
      background: none;
      color: var(--rl-muted);
      cursor: pointer;
      &:hover {
        background: var(--rl-coral-soft);
        color: var(--rl-coral-dark);
      }
    }
  }
  @media (max-width: 1199px) {
    .rl-cartp__layout {
      grid-template-columns: minmax(0, 1fr) 330px;
      gap: 24px;
    }
    .rl-line {
      grid-template-columns: 72px minmax(0, 1fr) auto 40px;
      grid-template-areas: 'pic name name del' 'pic qty sum sum';
      row-gap: 10px;
      &__pic {
        width: 72px;
        height: 72px;
      }
    }
  }
  @media (max-width: 989px) {
    .rl-cartp__layout {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  @media (max-width: 576px) {
    .rl-line {
      grid-template-columns: 60px minmax(0, 1fr) auto 36px;
      gap: 10px;
      &__pic {
        width: 60px;
        height: 60px;
      }
      &__name a {
        font-size: 14px;
      }
    }
  }
}
</style>
