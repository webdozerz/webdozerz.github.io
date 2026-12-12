<script lang="ts" setup>
// Полка товаров лентой: край следующей карточки и стрелки на десктопе
import type { RlProduct } from '~/utils/magazinribi.data'
import RlCard from '~/components/redesign/magazinribi/RlCard.vue'
import RlIcon from '~/components/redesign/magazinribi/RlIcon.vue'

defineProps<{ items: RlProduct[] }>()
const track = ref<HTMLElement | null>(null)
const go = (d: number) => {
  const el = track.value
  if (!el) return
  el.scrollBy({ left: d * el.clientWidth * 0.8, behavior: 'smooth' })
}
</script>

<template>
  <div class="rl-shelf">
    <button type="button" class="rl-shelf__arrow rl-shelf__arrow--l" aria-label="Назад" @click="go(-1)"><RlIcon name="left" /></button>
    <div ref="track" class="rl-shelf__track">
      <RlCard v-for="p in items" :key="p.id" :p="p" />
    </div>
    <button type="button" class="rl-shelf__arrow rl-shelf__arrow--r" aria-label="Вперёд" @click="go(1)"><RlIcon name="right" /></button>
  </div>
</template>
