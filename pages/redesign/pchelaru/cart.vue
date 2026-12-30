<script lang="ts" setup>
import { klPath, klPic, klRub } from '~/utils/pchelaru'
import { useKlCart } from '~/composables/usePchelaru'
import KlQty from '~/components/redesign/pchelaru/KlQty.vue'
import KlForm from '~/components/redesign/pchelaru/KlForm.vue'

useSeoMeta({ title: 'Корзина | Пасека Калёнова, концепт редизайна' })
const { lines, total, set, clear } = useKlCart()
const ready = ref(false)
onMounted(() => (ready.value = true))
const live = computed(() => lines.value.some((l) => l.p.live))
const subject = computed(() => [...lines.value.map((l) => `${l.p.n}${l.opt ? `, ${l.opt.toLowerCase()}` : ''} × ${l.n} = ${klRub(l.price * l.n)}`), `Итого ${klRub(total.value)}`, ''].join('\n'))
</script>

<template>
  <div class="kl-wrap kl-page">
    <div class="kl-page__head"><h1 class="kl-h1">Корзина</h1></div>
    <div v-if="ready && lines.length" class="kl-split kl-cart">
      <div>
        <article v-for="l in lines" :key="l.key" class="kl-line">
          <NuxtLink :to="klPath(`/product/${l.p.id}`)" class="kl-line__pic"><img :src="klPic(l.p.pic)" :alt="l.p.n" width="160" height="160" /></NuxtLink>
          <div class="kl-line__name">
            <NuxtLink :to="klPath(`/product/${l.p.id}`)">{{ l.p.n }}</NuxtLink>
            <small>{{ l.opt || l.p.unit }}</small>
          </div>
          <KlQty :model-value="l.n" @update:model-value="set(l.key, $event)" />
          <b class="kl-line__sum">{{ klRub(l.price * l.n) }}</b>
          <button type="button" class="kl-line__del" @click="set(l.key, 0)">Удалить</button>
        </article>
        <p class="kl-cart__total"><span>Итого</span><b>{{ klRub(total) }}</b></p>
        <p v-if="live" class="kl-lead">Маток и пчёл в сезон забирают на пасеке, без предоплаты. День приезда согласуем по телефону.</p>
        <button type="button" class="kl-link kl-cart__clear" @click="clear">Очистить корзину</button>
      </div>
      <div class="kl-panel">
        <h2 class="kl-h2 kl-cart__h">Оформить заказ</h2>
        <KlForm form="order" btn="Отправить заказ" :subject="subject" />
      </div>
    </div>
    <div v-else-if="ready" class="kl-text">
      <p class="kl-lead">Здесь пока пусто.</p>
      <NuxtLink :to="klPath('/shop')" class="kl-btn kl-btn--main">Открыть магазин</NuxtLink>
    </div>
  </div>
</template>

<style lang="scss">
.kl {
  .kl-cart {
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
    gap: 56px;
  }
  .kl-cart__h {
    margin-bottom: 24px;
    font-size: 30px;
  }
  .kl-line {
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr) auto 104px;
    align-items: center;
    gap: 4px 20px;
    padding: 20px 0;
    border-bottom: 1px solid var(--kl-line);
    &:first-child {
      padding-top: 0;
    }
  }
  .kl-line__pic {
    grid-row: span 2;
    border-radius: 16px;
    background: var(--kl-pale);
    img {
      width: 96px;
      height: 96px;
      object-fit: contain;
    }
  }
  .kl-line__name {
    align-self: end;
    a {
      font-size: 18px;
      font-weight: 500;
      line-height: 1.3;
      text-decoration: none;
    }
    small {
      display: block;
      font-size: 14px;
      color: var(--kl-muted);
    }
  }
  .kl-line .kl-qty,
  .kl-line__sum {
    grid-row: span 2;
  }
  .kl-line__sum {
    font-size: 18px;
    text-align: right;
    white-space: nowrap;
  }
  .kl-line__del {
    grid-column: 2;
    grid-row: 2;
    align-self: start;
    justify-self: start;
    padding: 4px 0;
    border: 0;
    background: none;
    font-size: 14px;
    color: var(--kl-muted);
    text-decoration: underline;
    text-underline-offset: 3px;
    cursor: pointer;
  }
  .kl-cart__total {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    padding: 28px 0;
    font-size: 20px;
    b {
      font-size: 32px;
      letter-spacing: -0.02em;
    }
  }
  .kl-cart__clear {
    margin-top: 16px;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
  }
}
@media (max-width: 989px) {
  .kl .kl-cart {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 576px) {
  .kl {
    .kl-line {
      grid-template-columns: 76px minmax(0, 1fr) auto;
      gap: 8px 14px;
      .kl-qty {
        grid-column: 2;
        grid-row: 2;
        height: 44px;
        grid-template-columns: 40px 40px 40px;
        justify-self: start;
        button,
        input {
          height: 44px;
        }
      }
    }
    .kl-line__pic img {
      width: 76px;
      height: 76px;
    }
    .kl-line__name {
      grid-column: 2 / -1;
      grid-row: 1;
    }
    .kl-line__sum {
      grid-column: 3;
      grid-row: 2;
    }
    .kl-line__del {
      grid-column: 2;
      grid-row: 3;
    }
  }
}
</style>
