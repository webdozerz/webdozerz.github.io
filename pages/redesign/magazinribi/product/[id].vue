<script lang="ts" setup>
import { RL_MIN, rlOff, rlPath, rlPerKg, rlProduct, rlRub, rlSection, rlUnit } from '~/utils/magazinribi'
import { rlProducts, type RlProduct } from '~/utils/magazinribi.data'
import { useRlShop } from '~/composables/useMagazinribi'
import RlQty from '~/components/redesign/magazinribi/RlQty.vue'
import RlIcon from '~/components/redesign/magazinribi/RlIcon.vue'
import RlShelf from '~/components/redesign/magazinribi/RlShelf.vue'

const route = useRoute()
const shop = useRlShop()
const p = computed(() => rlProduct(String(route.params.id)))
if (!p.value) throw createError({ statusCode: 404, statusMessage: 'Товар не найден' })
const sec = computed(() => rlSection(p.value!.sec))
useSeoMeta({ title: () => `${p.value?.n ?? 'Товар'} — Рыбная Лавка | Концепт редизайна` })

// Количество до добавления: кг — дробью, как у оригинала; «Предварительная сумма» пересчитывается сразу
const want = ref(1)
watch(
  () => route.params.id,
  () => (want.value = 1),
)
const inCart = computed(() => shop.qtyOf(p.value!.id))
const n = computed({
  get: () => (inCart.value ? inCart.value : want.value),
  set: (v: number) => {
    if (inCart.value) shop.set(p.value!, v)
    else want.value = v || 1
  },
})
const estimate = computed(() => Math.round(p.value!.price * n.value * 100) / 100)
// «Вас заинтересует» — как у оригинала; если там меньше четырёх, добираем из того же вида и раздела
const more = computed(() => {
  const x = p.value!
  const imgs = new Set([x.img])
  const rel = (x.rel.map(rlProduct).filter(Boolean) as RlProduct[]).filter((r) => r.sec === x.sec && !imgs.has(r.img) && imgs.add(r.img))
  const ids = new Set([x.id, ...rel.map((r) => r.id)])
  const same = rlProducts.filter((y) => y.sec === x.sec && !ids.has(y.id) && !imgs.has(y.img)).sort((a, b) => Number(b.sub === x.sub) - Number(a.sub === x.sub))
  return rel.length >= 4 ? rel : [...rel, ...same].slice(0, 8)
})
const off = computed(() => rlOff(p.value!))
</script>

<template>
  <div v-if="p" class="rl-wrap rl-prod">
    <nav class="rl-crumbs" aria-label="Хлебные крошки">
      <NuxtLink :to="rlPath()">Главная</NuxtLink><span>›</span>
      <NuxtLink v-if="sec" :to="rlPath(`/catalog/${sec.slug}`)">{{ sec.n }}</NuxtLink><span v-if="sec">›</span>
      <NuxtLink v-if="sec" :to="{ path: rlPath(`/catalog/${sec.slug}`), query: { sub: p.sub } }">{{ p.sub }}</NuxtLink>
    </nav>

    <div class="rl-prod__top">
      <div class="rl-prod__pic">
        <img :src="p.img" :alt="p.n" width="640" height="640" />
        <span v-if="off" class="rl-card__off">−{{ off }}%</span>
      </div>
      <div class="rl-prod__info">
        <h1 class="rl-prod__title">{{ p.n }}</h1>
        <p v-if="p.man" class="rl-prod__man">
          Производитель: <NuxtLink :to="rlPath(`/makers/${p.man[0]}`)">{{ p.man[1] }}</NuxtLink>
        </p>
        <div class="rl-prod__tags">
          <span class="rl-unit">{{ rlUnit(p) }}</span>
          <span v-if="p.lent" class="rl-flag rl-flag--lent"><RlIcon name="leaf" />Постный продукт</span>
          <span v-if="p.sale" class="rl-flag rl-flag--sale"><RlIcon name="percent" />Акция</span>
        </div>

        <div class="rl-prod__buy">
          <div class="rl-prod__price">
            <b>{{ rlRub(p.price) }}</b>
            <small>{{ rlUnit(p) }}</small>
            <s v-if="p.old">{{ rlRub(p.old) }}</s>
          </div>
          <p v-if="rlPerKg(p)" class="rl-prod__perkg">{{ rlPerKg(p) }}</p>

          <div class="rl-prod__row">
            <RlQty v-model="n" :p="p" big />
            <button v-if="!inCart" type="button" class="rl-btn rl-btn--main" @click="shop.add(p, want)">Добавить в корзину</button>
            <NuxtLink v-else :to="rlPath('/cart')" class="rl-btn rl-btn--soft"><RlIcon name="check" />Перейти в корзину</NuxtLink>
          </div>
          <p class="rl-prod__help">
            {{ p.u === 'kg' ? 'Вводите количество в кг. Для 1,5 кг введите 1,5.' : 'Вводите количество в шт.' }}
          </p>
          <p class="rl-prod__est">
            Предварительная сумма: <b>{{ rlRub(estimate, true) }}</b>
            <span v-if="p.u === 'kg'">, фактический вес и итог подтвердит оператор</span>
          </p>
        </div>

        <ul class="rl-prod__terms">
          <li>Доставка по Москве и области до 30 км от МКАД, 1–3 рабочих дня</li>
          <li>Минимальный заказ {{ rlRub(RL_MIN) }}, по Москве бесплатно от 3 000 ₽</li>
          <li>Оплата при получении</li>
        </ul>
      </div>
    </div>

    <section class="rl-sec rl-prod__about">
      <h2>О товаре</h2>
      <!-- описание и характеристики — тексты оригинала без изменений -->
      <div class="rl-prose" v-html="p.desc" />
    </section>

    <section v-if="more.length" class="rl-sec">
      <div class="rl-sec-head"><h2>Вас заинтересует</h2></div>
      <RlShelf :items="more" />
    </section>
  </div>
</template>

<style lang="scss">
.rl .rl-prod {
  &__top {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
    gap: 40px;
    margin-top: 18px;
  }
  &__pic {
    position: relative;
    aspect-ratio: 1;
    border-radius: var(--rl-panel);
    background: var(--rl-ice);
    overflow: hidden;
    img {
      position: absolute;
      inset: 10%;
      width: 80%;
      height: 80%;
      object-fit: contain;
      mix-blend-mode: multiply;
    }
  }
  &__title {
    font-size: clamp(26px, 2.8vw, 40px);
    line-height: 1.15;
  }
  &__man {
    margin-top: 10px;
    color: var(--rl-muted);
    a {
      color: var(--rl-navy);
      font-weight: 500;
    }
  }
  &__tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 14px;
    .rl-flag {
      min-height: 28px;
      font-size: 13px;
      padding: 3px 10px;
    }
  }
  &__buy {
    margin-top: 28px;
    padding: 28px;
    border: 1px solid var(--rl-line);
    border-radius: 28px;
    background: #fff;
  }
  &__price {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 8px 10px;
    b {
      font-size: 34px;
      font-weight: 700;
    }
    small {
      color: var(--rl-muted);
    }
    s {
      color: var(--rl-muted);
      font-size: 17px;
    }
  }
  &__perkg {
    margin-top: 2px;
    color: var(--rl-muted);
    font-size: 14px;
  }
  &__row {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 16px;
    .rl-qty {
      background: #fff;
    }
    .rl-btn {
      flex: 1;
      min-height: 48px;
    }
  }
  &__help {
    margin-top: 10px;
    font-size: 13px;
    color: var(--rl-muted);
  }
  &__est {
    margin-top: 6px;
    font-size: 15px;
    b {
      font-variant-numeric: tabular-nums;
    }
    span {
      color: var(--rl-muted);
      font-size: 13.5px;
    }
  }
  ul.rl-prod__terms {
    display: grid;
    gap: 10px;
    margin: 20px 0 0;
    padding: 0;
    list-style: none;
    li {
      font-size: 14.5px;
    }
  }
  &__about h2 {
    font-size: clamp(22px, 2.4vw, 28px);
    margin-bottom: 12px;
  }
}
@media (max-width: 989px) {
  .rl .rl-prod__top {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }
  .rl .rl-prod__pic {
    max-width: 520px;
    width: 100%;
    margin: 0 auto;
  }
}
@media (max-width: 576px) {
  .rl .rl-prod {
    &__buy {
      padding: 16px;
    }
    &__price b {
      font-size: 28px;
    }
    &__row .rl-btn {
      flex-basis: 100%;
    }
  }
}
</style>
