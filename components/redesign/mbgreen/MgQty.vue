<script lang="ts" setup>
// Счётчик штук: − N +, число можно ввести руками (оптом берут десятками)
const props = withDefaults(defineProps<{ modelValue: number; min?: number; max?: number; size?: 'md' | 'lg' }>(), { min: 0, max: 999, size: 'md' })
const emit = defineEmits<{ 'update:modelValue': [number] }>()
const put = (v: number) => emit('update:modelValue', Math.max(props.min, Math.min(props.max, Math.round(v) || 0)))
const onInput = (e: Event) => {
  const el = e.target as HTMLInputElement
  const v = Number(el.value.replace(/\D/g, ''))
  if (el.value === '') return
  put(v)
}
const onBlur = (e: Event) => {
  const el = e.target as HTMLInputElement
  if (el.value === '') put(props.min)
  el.value = String(props.modelValue)
}
</script>

<template>
  <div class="mg-qty" :class="`mg-qty--${size}`">
    <button type="button" class="mg-qty__btn" aria-label="Меньше" @click="put(modelValue - 1)">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12" /></svg>
    </button>
    <label class="mg-qty__val">
      <input :value="modelValue" inputmode="numeric" :style="{ width: `${String(modelValue).length + 0.6}ch` }" aria-label="Количество" @input="onInput" @blur="onBlur" />
      <span>шт.</span>
    </label>
    <button type="button" class="mg-qty__btn" aria-label="Больше" @click="put(modelValue + 1)">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6v12M6 12h12" /></svg>
    </button>
  </div>
</template>
