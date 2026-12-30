<script lang="ts" setup>
import BzIcon from '~/components/redesign/22bee/BzIcon.vue'
// явно: автоимпорт Nuxt пропускает часть экспортов этого файла, и пререндер падает
import { bzPacks, type BzSort, type BzTare } from '~/utils/22bee'

// Счётчик упаковок: куботейнеры выбранной тары, у сотов — ящики. Пока сорта в этой таре нет в заявке — кнопка «В заявку».
const props = withDefaults(defineProps<{ sort: BzSort; tare: BzTare; big?: boolean }>(), { big: false })
const order = useBee22Order()
const ui = useBee22Ui()

const qty = computed(() => order.qtyOf(props.sort, props.tare))
const unit = computed(() => (props.tare.box ? 'ящ.' : 'куб.'))
const onAdd = () => {
  order.add(props.sort, props.tare)
  ui.say(`${props.sort.short}: ${bzPacks(props.tare, 1)} · ${props.tare.box ? '≈ ' : ''}${props.tare.kg} кг в заявке`)
}
const onInput = (e: Event) => {
  const v = Number((e.target as HTMLInputElement).value)
  if (v) order.setQty(props.sort, props.tare, Math.max(v, 1))
}
</script>

<template>
  <button v-if="!props.sort.stock" type="button" class="bz-btn bz-btn--off bz-qtybtn" :class="{ 'is-big': props.big }" disabled>Нет в наличии</button>
  <button v-else-if="!qty" type="button" class="bz-btn bz-btn--main bz-qtybtn" :class="{ 'is-big': props.big }" @click="onAdd">
    <BzIcon name="plus" :size="18" />
    <span>В заявку</span>
  </button>
  <div v-else class="bz-qty" :class="{ 'is-big': props.big }">
    <button type="button" :aria-label="`Убрать один, ${props.sort.short}`" @click="order.sub(props.sort, props.tare)"><BzIcon :name="qty <= 1 ? 'trash' : 'minus'" :size="18" /></button>
    <label>
      <input
        :value="qty"
        type="number"
        inputmode="numeric"
        min="1"
        :style="{ width: `${String(qty).length + 0.6}ch` }"
        :aria-label="`Количество, ${props.sort.short}`"
        @change="onInput"
      />
      <span>{{ unit }}</span>
    </label>
    <button type="button" :aria-label="`Добавить один, ${props.sort.short}`" @click="order.add(props.sort, props.tare)"><BzIcon name="plus" :size="18" /></button>
  </div>
</template>
