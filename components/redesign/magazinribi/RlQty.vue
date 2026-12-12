<script lang="ts" setup>
// Счётчик количества: кг — дробью (1,5), как у оригинала; шт. — целыми. Ноль — товар убирается из корзины.
import type { RlProduct } from '~/utils/magazinribi.data'

const props = defineProps<{ p: RlProduct; modelValue: number; big?: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [number] }>()

const show = (v: number) => v.toLocaleString('ru-RU', { maximumFractionDigits: 1 })
const text = ref(show(props.modelValue))
watch(
  () => props.modelValue,
  (v) => {
    text.value = show(v)
  },
)
const step = (d: number) => {
  const v = props.modelValue
  const next = d < 0 && v <= 1 ? 0 : d < 0 && v % 1 ? Math.floor(v) : v + d
  emit('update:modelValue', Math.max(0, next))
}
const commit = () => {
  const v = Number(text.value.replace(',', '.').replace(/[^\d.]/g, ''))
  if (!Number.isFinite(v) || v <= 0) {
    text.value = show(props.modelValue)
    return
  }
  emit('update:modelValue', props.p.u === 'kg' ? Math.round(v * 10) / 10 : Math.max(1, Math.round(v)))
}
const width = computed(() => `${Math.max(2, text.value.length) + 0.6}ch`)
</script>

<template>
  <div class="rl-qty" :class="{ 'rl-qty--big': big }">
    <button type="button" :aria-label="`Уменьшить количество`" @click="step(-1)">−</button>
    <label>
      <input
        v-model="text"
        :inputmode="p.u === 'kg' ? 'decimal' : 'numeric'"
        :style="{ width }"
        :aria-label="p.u === 'kg' ? 'Количество, кг' : 'Количество, шт.'"
        @change="commit"
        @keydown.enter="commit"
      />
      <span>{{ p.u === 'kg' ? 'кг' : 'шт.' }}</span>
    </label>
    <button type="button" aria-label="Увеличить количество" @click="step(1)">+</button>
  </div>
</template>
