<script lang="ts" setup>
// Первый экран «Карта доставки»: их зоны из таблицы тарифов на карте (МКАД, 30 км, юг — по московскому тарифу),
// маршрут от лавки в Бирюлёво до выбранного города и шкала корзины: минимум 2 000 ₽ и порог бесплатной доставки зоны.
import { RL_HOOK, RL_MIN, RL_SHOP, rlPath, rlPlaces, rlProduct, rlRub, rlShort, rlUnit, rlZone, type RlPlace } from '~/utils/magazinribi'
import type { RlProduct } from '~/utils/magazinribi.data'
import { useRlShop } from '~/composables/useMagazinribi'
import RlIcon from '~/components/redesign/magazinribi/RlIcon.vue'
import RlQty from '~/components/redesign/magazinribi/RlQty.vue'

const shop = useRlShop()
const hits = RL_HOOK.map((id) => rlProduct(id)).filter(Boolean) as RlProduct[]
const pick = (pl: RlPlace) => shop.setPlace(pl.n, pl.zone)
const cur = computed(() => rlPlaces.find((p) => p.n === shop.place.value) ?? rlPlaces[0])
const km = computed(() => Math.round(Math.hypot(cur.value.x - RL_SHOP.x, cur.value.y - RL_SHOP.y)))

// Шкала: до порога бесплатной доставки зоны и чуть дальше
const top = computed(() => shop.zone.value.free * 1.2)
const pos = (v: number) => `${Math.min(100, (v / top.value) * 100)}%`
const state = computed(() => {
  if (!shop.total.value) return { tone: '', text: `Минимальный заказ ${rlRub(RL_MIN)}, доставка бесплатно от ${rlRub(shop.zone.value.free)}.` }
  if (shop.lack.value > 0) return { tone: '', text: `До минимального заказа ещё ${rlRub(shop.lack.value)}` }
  if (shop.fee.value > 0)
    return { tone: 'ok', text: `Можно оформлять. Доставка ${rlRub(shop.fee.value)}, до бесплатной ${rlRub(shop.toFree.value)}` }
  return { tone: 'free', text: 'Доставка бесплатно, можно оформлять' }
})
const n = (p: RlProduct) => shop.qtyOf(p.id)
const msk = rlZone('msk')
const mo = rlZone('mo')
// Подписи у краёв карты — с другой стороны точки
const left = (pl: RlPlace) => pl.x < -8 || pl.n === 'Подольск'
const mid = (pl: RlPlace) => pl.n === 'Москва' || pl.n === 'Домодедово'
const anchor = (pl: RlPlace) => (left(pl) ? 'end' : 'start')
const dx = (pl: RlPlace) => (left(pl) ? -2.6 : 2.6)
</script>

<template>
  <section class="rl-hook" aria-labelledby="rl-hook-title">
    <div class="rl-hook__scene">
      <div class="rl-hook__text">
        <h1 id="rl-hook-title">Море вкуса <span>на вашем столе</span></h1>
        <p>
          Рыба, икра и морепродукты с доставкой по Москве и области до 30 км от МКАД. Оплата при получении, вес и дату доставки
          подтвердит оператор.
        </p>
      </div>

      <div class="rl-hook__map">
        <svg viewBox="-64 -56 128 112" role="group" aria-label="Карта зон доставки: выберите город">
          <defs>
            <pattern id="rl-waves" width="8" height="4" patternUnits="userSpaceOnUse">
              <path d="M0 2q2-1.6 4 0t4 0" fill="none" stroke="#c9d1ea" stroke-width=".35" />
            </pattern>
          </defs>
          <rect x="-64" y="-56" width="128" height="112" fill="url(#rl-waves)" opacity=".7" />
          <ellipse cx="0" cy="1" rx="44.7" ry="48.9" class="rl-map__zone2" :class="{ on: shop.zoneId.value === 'mo' }" />
          <!-- юг до Подольска и Домодедово — по московскому тарифу -->
          <path
            d="M0 -17.9C8.1 -17.9 14.7 -9.5 14.7 1C14.7 12 15.6 24 14.6 33C13.6 41 4 42.4 -1 41.8C-8 41.2 -10.6 37 -9.9 30C-9.3 24 -14.7 12 -14.7 1C-14.7 -9.5 -8.1 -17.9 0 -17.9Z"
            class="rl-map__zone1"
            :class="{ on: shop.zoneId.value === 'msk' }"
          />
          <ellipse cx="0" cy="1" rx="14.7" ry="18.9" class="rl-map__mkad" />
          <text x="0" y="-14.6" class="rl-map__ring">МКАД</text>
          <text x="0" y="-49.6" class="rl-map__ring">30 км от МКАД</text>

          <line :x1="RL_SHOP.x" :y1="RL_SHOP.y" :x2="cur.x" :y2="cur.y" class="rl-map__route" />

          <g
            v-for="pl in rlPlaces"
            :key="pl.n"
            class="rl-map__pl"
            :class="[`z-${pl.zone}`, { on: pl.n === cur.n, msk: pl.n === 'Москва' }]"
            role="button"
            tabindex="0"
            :aria-pressed="pl.n === cur.n"
            :aria-label="`${pl.n}: доставка ${rlZone(pl.zone).fee} ₽, бесплатно от ${rlZone(pl.zone).free} ₽`"
            @click="pick(pl)"
            @keydown.enter.prevent="pick(pl)"
            @keydown.space.prevent="pick(pl)"
          >
            <circle :cx="pl.x" :cy="pl.y" r="5" class="rl-map__hit" />
            <circle v-if="pl.n === cur.n" :cx="pl.x" :cy="pl.y" r="3.4" class="rl-map__halo" />
            <circle :cx="pl.x" :cy="pl.y" :r="pl.n === 'Москва' ? 2 : 1.4" class="rl-map__dot" />
            <text :x="mid(pl) ? pl.x : pl.x + dx(pl)" :y="pl.n === 'Москва' ? pl.y - 3.4 : mid(pl) ? pl.y + 4.6 : pl.y + 1.2" :text-anchor="mid(pl) ? 'middle' : anchor(pl)">
              {{ pl.n }}
            </text>
          </g>

          <g class="rl-map__shop" :transform="`translate(${RL_SHOP.x} ${RL_SHOP.y})`">
            <path d="M0 0c-2.6-3-4-5-4-6.8a4 4 0 0 1 8 0C4-5 2.6-3 0 0Z" />
            <circle cx="0" cy="-6.8" r="1.5" fill="#fff" />
            <text x="-1" y="4.8" text-anchor="end">Лавка · Бирюлёво</text>
          </g>
        </svg>
      </div>

      <div class="rl-hook__panel">
        <div class="rl-hook__where">
          <p>
            <b>{{ cur.n }}</b>
            <span v-if="cur.n !== 'Москва'"> · ≈{{ km }} км от лавки</span>
            <br />
            Доставка {{ rlRub(shop.zone.value.fee) }}, бесплатно от {{ rlRub(shop.zone.value.free) }}, <span class="rl-nw">1–3 рабочих дня</span>
          </p>
        </div>
        <div class="rl-hook__zones" role="radiogroup" aria-label="Зона доставки">
          <button type="button" role="radio" :aria-checked="shop.zoneId.value === 'msk'" :class="{ on: shop.zoneId.value === 'msk' }" @click="pick(rlPlaces[0])">
            Москва и юг · {{ rlRub(msk.fee) }}
          </button>
          <button type="button" role="radio" :aria-checked="shop.zoneId.value === 'mo'" :class="{ on: shop.zoneId.value === 'mo' }" @click="pick(rlPlaces[5])">
            Область до 30 км · {{ rlRub(mo.fee) }}
          </button>
        </div>

        <div class="rl-scale" :class="`is-${state.tone}`">
          <div class="rl-scale__head">
            <span>В корзине</span>
            <b>{{ rlRub(shop.total.value) }}</b>
          </div>
          <div class="rl-scale__track">
            <i :style="{ width: pos(shop.total.value) }" />
            <span class="rl-scale__mark" :class="{ done: shop.total.value >= RL_MIN }" :style="{ left: pos(RL_MIN) }">
              <em>{{ rlRub(RL_MIN) }}</em><small>минимум</small>
            </span>
            <span class="rl-scale__mark rl-scale__mark--free" :class="{ done: shop.total.value >= shop.zone.value.free }" :style="{ left: pos(shop.zone.value.free) }">
              <em>{{ rlRub(shop.zone.value.free) }}</em><small>бесплатно</small>
            </span>
          </div>
          <p class="rl-scale__state" aria-live="polite">
            <RlIcon v-if="state.tone" name="check" />{{ state.text }}
          </p>
        </div>

        <ul class="rl-hook__hits">
          <li v-for="p in hits" :key="p.id">
            <NuxtLink :to="rlPath(`/product/${p.id}`)" class="rl-hook__pic"><img :src="p.img" :alt="p.n" width="120" height="120" /></NuxtLink>
            <div>
              <NuxtLink :to="rlPath(`/product/${p.id}`)" class="rl-hook__name">{{ rlShort(p.n, 30) }}</NuxtLink>
              <span class="rl-hook__price"><b>{{ rlRub(p.price) }}</b> {{ rlUnit(p) }}</span>
            </div>
            <button v-if="!n(p)" type="button" class="rl-hook__plus" :aria-label="`Добавить: ${p.n}`" @click="shop.add(p)"><RlIcon name="plus" /></button>
            <RlQty v-else :model-value="n(p)" :p="p" @update:model-value="shop.set(p, $event)" />
          </li>
        </ul>
        <NuxtLink :to="rlPath('/cart')" class="rl-btn rl-btn--main rl-hook__go">
          {{ shop.total.value ? 'Перейти в корзину' : 'Открыть каталог' }}
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style lang="scss">
.rl .rl-hook {
  padding-top: 20px;
  &__scene {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
    grid-template-rows: auto 1fr;
    gap: 0 40px;
    padding: 56px;
    border-radius: var(--rl-panel);
    background: var(--rl-ice);
    overflow: hidden;
  }
  &__text {
    grid-column: 1;
    h1 {
      font-size: clamp(34px, 3.6vw, 52px);
      line-height: 1.06;
      font-weight: 500;
      letter-spacing: -0.025em;
      color: var(--rl-ink);
      text-wrap: balance;
      span {
        color: var(--rl-navy);
      }
    }
    p {
      margin-top: 16px;
      max-width: 520px;
      font-size: 17px;
      line-height: 1.5;
      color: var(--rl-muted);
    }
  }
  &__map {
    grid-column: 2;
    grid-row: 1 / span 2;
    position: relative;
    min-height: 420px;
    svg {
      position: absolute;
      inset: 0;
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
      font-family: inherit;
    }
  }
  &__panel {
    grid-column: 1;
    align-self: end;
    margin-top: 32px;
    padding: 24px;
    border-radius: 28px;
    background: #fff;
  }
  &__where {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    p {
      font-size: 14px;
      line-height: 1.5;
      color: var(--rl-muted);
    }
    b {
      font-size: 17px;
      color: var(--rl-ink);
    }
  }
  &__zones {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
    margin-top: 14px;
    padding: 4px;
    border-radius: 12px;
    background: var(--rl-ice);
    button {
      min-height: 38px;
      padding: 6px 10px;
      border: 0;
      border-radius: 12px;
      background: transparent;
      font: inherit;
      font-size: 13.5px;
      font-weight: 500;
      color: var(--rl-muted);
      cursor: pointer;
      white-space: nowrap;
      &.on {
        background: #fff;
        color: var(--rl-navy);
        box-shadow: 0 1px 3px rgba(21, 29, 104, 0.14);
      }
    }
  }
  ul.rl-hook__hits {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
    margin: 14px 0 0;
    padding: 0;
    list-style: none;
    li {
      display: grid;
      grid-template-rows: auto 1fr auto;
      gap: 8px;
      padding: 8px;
      border: 1px solid var(--rl-line);
      border-radius: 20px;
      > .rl-hook__plus,
      > .rl-qty {
        justify-self: stretch;
      }
      > .rl-qty {
        justify-content: space-between;
        height: 34px;
        button {
          width: 28px;
        }
      }
    }
  }
  &__pic {
    position: relative;
    display: block;
    height: 64px;
    img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }
  &__name {
    display: block;
    min-height: 2.6em;
    font-size: 12.5px;
    line-height: 1.3;
    font-weight: 500;
    color: var(--rl-ink);
    text-decoration: none;
    &:hover {
      color: var(--rl-navy);
    }
  }
  &__price {
    display: block;
    margin-top: 2px;
    font-size: 12px;
    color: var(--rl-muted);
    white-space: nowrap;
    b {
      font-size: 14px;
      color: var(--rl-ink);
    }
  }
  &__plus {
    display: inline-grid;
    place-items: center;
    width: 100%;
    height: 34px;
    border: 0;
    border-radius: 12px;
    background: var(--rl-sky);
    color: var(--rl-navy);
    cursor: pointer;
    .rl-icon {
      width: 18px;
      height: 18px;
    }
    &:hover {
      background: var(--rl-navy);
      color: #fff;
    }
  }
  &__go {
    width: 100%;
    margin-top: 14px;
  }
}

/* карта */
.rl .rl-map {
  &__zone2 {
    fill: #fff;
    stroke: var(--rl-navy);
    stroke-width: 0.35;
    stroke-dasharray: 1.4 1.2;
    opacity: 0.85;
    transition: fill 0.2s;
    &.on {
      fill: #f4f6fd;
    }
  }
  &__zone1 {
    fill: #e8ecf9;
    transition: fill 0.2s;
    &.on {
      fill: #d5dcf6;
    }
  }
  &__mkad {
    fill: none;
    stroke: var(--rl-navy);
    stroke-width: 0.6;
  }
  &__ring {
    font-size: 2.7px;
    font-weight: 600;
    fill: #7a82a8;
    text-anchor: middle;
    paint-order: stroke;
    stroke: #eef1f8;
    stroke-width: 1px;
    letter-spacing: 0.04em;
  }
  &__route {
    stroke: var(--rl-coral);
    stroke-width: 0.6;
    stroke-dasharray: 1.2 1;
    stroke-linecap: round;
    animation: rl-route 1.4s linear infinite;
  }
  &__pl {
    cursor: pointer;
    outline: none;
    text {
      font-size: 3.1px;
      font-weight: 500;
      fill: var(--rl-ink);
      paint-order: stroke;
      stroke: #fff;
      stroke-width: 1.3px;
      stroke-linejoin: round;
    }
    &.msk text {
      font-size: 3.8px;
      font-weight: 700;
      fill: var(--rl-navy);
      stroke: #e6eaf8;
    }
    &:hover text,
    &:focus-visible text,
    &.on text {
      fill: var(--rl-coral-dark);
      font-weight: 700;
    }
  }
  &__hit {
    fill: transparent;
  }
  &__dot {
    fill: var(--rl-navy);
  }
  &__pl.z-mo .rl-map__dot {
    fill: #fff;
    stroke: var(--rl-navy);
    stroke-width: 0.5;
  }
  &__pl.on .rl-map__dot {
    fill: var(--rl-coral);
    stroke: none;
  }
  &__halo {
    fill: none;
    stroke: var(--rl-coral);
    stroke-width: 0.5;
    transform-box: fill-box;
    transform-origin: center;
    animation: rl-halo 1.8s ease-out infinite;
  }
  &__shop {
    path {
      fill: var(--rl-navy);
    }
    text {
      font-size: 2.9px;
      font-weight: 600;
      fill: var(--rl-navy);
      paint-order: stroke;
      stroke: #fff;
      stroke-width: 0.9px;
    }
  }
}
@keyframes rl-route {
  to {
    stroke-dashoffset: -2.2;
  }
}
@keyframes rl-halo {
  from {
    transform: scale(0.6);
    opacity: 1;
  }
  to {
    transform: scale(1.5);
    opacity: 0;
  }
}

@media (max-width: 1199px) {
  .rl .rl-hook {
    &__scene {
      padding: 28px;
      gap: 0 20px;
    }
    ul.rl-hook__hits {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
}
@media (max-width: 989px) {
  .rl .rl-hook {
    &__scene {
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: auto;
    }
    &__map {
      grid-column: 1;
      grid-row: auto;
      margin: 12px auto 0;
      width: min(100%, 520px);
      min-height: 0;
      aspect-ratio: 128 / 112;
    }
    &__panel {
      margin-top: 8px;
    }
    ul.rl-hook__hits {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }
}
@media (max-width: 576px) {
  .rl .rl-hook {
    padding-top: 12px;
    &__scene {
      margin: 0 -8px;
      padding: 22px 14px 14px;
      border-radius: 28px;
    }
    &__text p {
      font-size: 15px;
    }
    &__map {
      margin: 4px -6px 0;
      width: auto;
    }
    &__panel {
      padding: 14px;
    }
    &__zones button {
      font-size: 12.5px;
      padding: 6px 4px;
    }
    ul.rl-hook__hits {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
}
@media (max-width: 375px) {
  .rl .rl-hook__zones {
    grid-template-columns: 1fr;
  }
}
</style>
