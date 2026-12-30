<script lang="ts" setup>
const model = defineModel<number>({ default: 1 })
withDefaults(defineProps<{ min?: number }>(), { min: 1 })
const type = (e: Event) => {
  const el = e.target as HTMLInputElement
  model.value = Math.min(999, Math.max(1, parseInt(el.value, 10) || 1))
  el.value = String(model.value)
}
</script>

<template>
  <span class="kl-qty">
    <button type="button" aria-label="Меньше" :disabled="model <= min" @click="model = Math.max(min, model - 1)">−</button>
    <input :value="model" inputmode="numeric" aria-label="Количество" @change="type" />
    <button type="button" aria-label="Больше" @click="model = Math.min(999, model + 1)">+</button>
  </span>
</template>
