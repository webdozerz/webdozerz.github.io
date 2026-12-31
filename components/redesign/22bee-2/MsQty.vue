<script lang="ts" setup>
import type { MsGood, MsTare } from '~/utils/22bee2'
import { useMedSoty } from '~/composables/useMedSoty'
import MsIcon from './MsIcon.vue'

const props = withDefaults(defineProps<{ good: MsGood; tare: MsTare; label?: string }>(), { label: 'В заявку' })
const { qtyOf, setQty, add, sub } = useMedSoty()
const qty = computed(() => qtyOf(props.good, props.tare))
const onInput = (e: Event) => {
  const el = e.target as HTMLInputElement
  const n = Number(el.value.replace(/\D/g, ''))
  setQty(props.good, props.tare, n ? Math.max(props.good.min, n) : 0)
  el.value = String(qty.value)
}
</script>

<template>
  <button v-if="!qty" type="button" class="ms-btn ms-btn--soft ms-add" @click="add(good, tare)">{{ label }}</button>
  <div v-else class="ms-qty">
    <button type="button" :aria-label="`Меньше: ${good.short}`" @click="sub(good, tare)"><MsIcon name="minus" /></button>
    <input :value="qty" type="text" inputmode="numeric" :aria-label="`Количество: ${good.short}`" @change="onInput" />
    <button type="button" :aria-label="`Больше: ${good.short}`" @click="add(good, tare)"><MsIcon name="plus" /></button>
  </div>
</template>
