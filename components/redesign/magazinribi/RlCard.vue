<script lang="ts" setup>
// Карточка «Ценник лавки»: фото на белом, плашка единицы, цена за кг у коробок и банок, скидка в процентах
import { rlOff, rlPath, rlPerKg, rlRub, rlShort, rlUnit } from '~/utils/magazinribi'
import type { RlProduct } from '~/utils/magazinribi.data'
import { useRlShop } from '~/composables/useMagazinribi'
import RlQty from '~/components/redesign/magazinribi/RlQty.vue'
import RlIcon from '~/components/redesign/magazinribi/RlIcon.vue'

const props = defineProps<{ p: RlProduct }>()
const shop = useRlShop()
const n = computed({
  get: () => shop.qtyOf(props.p.id),
  set: (v: number) => shop.set(props.p, v),
})
const off = computed(() => rlOff(props.p))
const perKg = computed(() => rlPerKg(props.p))
const to = computed(() => rlPath(`/product/${props.p.id}`))
</script>

<template>
  <article class="rl-card">
    <NuxtLink :to="to" class="rl-card__pic">
      <img :src="p.img" :alt="p.n" loading="lazy" width="300" height="300" />
      <span v-if="off" class="rl-card__off">−{{ off }}%</span>
    </NuxtLink>
    <div class="rl-card__body">
      <div class="rl-card__unit">
        <span class="rl-unit">{{ rlUnit(p) }}</span>
        <span v-if="p.lent" class="rl-card__lent" title="Постные продукты"><RlIcon name="leaf" />постное</span>
      </div>
      <NuxtLink :to="to" class="rl-card__name" :title="p.n">{{ rlShort(p.n) }}</NuxtLink>
      <p v-if="perKg" class="rl-card__perkg">{{ perKg }}</p>
      <div class="rl-card__buy">
        <div class="rl-card__price">
          <b>{{ rlRub(p.price) }}</b>
          <s v-if="p.old">{{ rlRub(p.old) }}</s>
        </div>
        <button v-if="!n" type="button" class="rl-btn rl-btn--soft rl-card__add" @click="shop.add(p)">
          <RlIcon name="cart" />В корзину
        </button>
        <div v-else class="rl-card__in">
          <RlQty v-model="n" :p="p" />
          <span>{{ rlRub(p.price * n) }}</span>
        </div>
      </div>
    </div>
  </article>
</template>
