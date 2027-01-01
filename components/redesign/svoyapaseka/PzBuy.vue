<script lang="ts" setup>
import type { PzProduct } from '~/utils/svoyapaseka'
import PzQty from './PzQty.vue'

// Выбор фасовки и покупка: страница товара и быстрый просмотр
const props = defineProps<{ p: PzProduct }>()
const { add, dialog } = usePz()
const i = ref(0)
const n = ref(1)
watch(() => props.p.id, () => ((i.value = 0), (n.value = 1)))
const v = computed(() => props.p.v[i.value])
const perKg = (x: { n: string; price: number }) => {
  const m = x.n.replace(',', '.').match(/^([\d.]+) (кг|г)$/)
  return m ? x.price / (m[2] === 'кг' ? +m[1] : +m[1] / 1000) : 0
}
const kg = computed(() => props.p.c === 'med' && v.value.n !== '1 кг' ? perKg(v.value) : 0)
</script>

<template>
  <div class="pz-buy">
    <div v-if="p.v.length > 1 || p.v[0].n" class="pz-packs" role="radiogroup" aria-label="Фасовка">
      <button v-for="(x, k) in p.v" :key="x.n" type="button" role="radio" :aria-checked="k === i" :class="{ on: k === i }" @click="i = k">
        <span>{{ x.n }}</span><small v-if="x.price">{{ pzRub(x.price) }}</small>
      </button>
    </div>
    <template v-if="v.price">
      <p class="pz-buy__price"><b>{{ pzRub(v.price * n) }}</b><span v-if="kg">{{ pzRub(kg) }} за кг</span></p>
      <div class="pz-buy__row">
        <PzQty v-model="n" />
        <button type="button" class="pz-btn pz-btn--main" @click="add(p, i, n)">В корзину</button>
      </div>
      <button type="button" class="pz-link pz-buy__one" @click="dialog = { kind: 'one', id: p.id, i }">Купить в один клик</button>
    </template>
    <template v-else>
      <p class="pz-buy__price"><b>Цена по запросу</b></p>
      <p class="pz-muted">Пришлём письмо с точной ценой и ссылкой на оплату, она действует 24 часа.</p>
      <button type="button" class="pz-btn pz-btn--main" @click="dialog = { kind: 'ask', id: p.id, i }">Купить под заказ</button>
    </template>
  </div>
</template>
