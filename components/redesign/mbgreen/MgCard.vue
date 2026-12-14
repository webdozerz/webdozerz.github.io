<script lang="ts" setup>
// K33 «Спальное место»: предметка на белом, ярусы и размер спального места строкой, цена за место у многоярусных, «В корзину» → счётчик
import { mgAsset, mgPath, mgPerPlace, mgRub, mgSizeCount, mgTiersText, mgPlural } from '~/utils/mbgreen'
import type { MgProduct } from '~/utils/mbgreen.data'
import { useMgShop } from '~/composables/useMbgreen'
import MgIcon from '~/components/redesign/mbgreen/MgIcon.vue'
import MgQty from '~/components/redesign/mbgreen/MgQty.vue'

const props = defineProps<{ p: MgProduct; row?: boolean }>()
const shop = useMgShop()
const to = computed(() => mgPath(`/product/${props.p.id}`))
const more = computed(() => mgSizeCount(props.p) - 1)
const facts = computed(() => [mgTiersText(props.p.tiers), props.p.size ? `${props.p.size.replace('×', ' × ')} см` : ''].filter(Boolean).join(' · '))
const qty = computed({
  get: () => shop.qtyOf(props.p.id),
  set: (v: number) => shop.set(props.p, v),
})
</script>

<template>
  <article class="mg-card" :class="{ 'mg-card--row': row }">
    <NuxtLink :to="to" class="mg-card__photo">
      <img :src="mgAsset(p.img)" :alt="p.n" loading="lazy" width="640" height="640" />
    </NuxtLink>
    <div class="mg-card__body">
      <div class="mg-card__meta">
        <span>{{ facts }}</span>
        <button
          type="button"
          class="mg-card__cmp"
          :class="{ 'is-on': shop.inCompare(p.id) }"
          :aria-pressed="shop.inCompare(p.id)"
          :title="shop.inCompare(p.id) ? 'Убрать из сравнения' : 'Добавить к сравнению'"
          @click="shop.toggleCompare(p)"
        >
          <MgIcon name="compare" />
        </button>
      </div>
      <NuxtLink :to="to" class="mg-card__name">{{ p.n }}</NuxtLink>
      <NuxtLink v-if="more > 0" :to="to" class="mg-card__sizes">ещё {{ more }} {{ mgPlural(more, 'размер', 'размера', 'размеров') }}</NuxtLink>
      <div class="mg-card__foot">
        <div class="mg-card__price">
          <b>{{ mgRub(p.price) }}</b>
          <span v-if="mgPerPlace(p)">{{ mgRub(mgPerPlace(p)) }} за место</span>
        </div>
        <button v-if="!qty" type="button" class="mg-btn mg-btn--main mg-card__buy" @click="shop.add(p)">В корзину</button>
        <MgQty v-else v-model="qty" />
      </div>
    </div>
  </article>
</template>
