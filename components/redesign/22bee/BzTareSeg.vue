<script lang="ts" setup>
// явно: автоимпорт Nuxt пропускает часть экспортов этого файла, и пререндер падает
import { bzTaresOf, type BzSort } from '~/utils/22bee'
// Выбор тары сорта: 34 или 15 кг. Число на кнопке — сколько упаковок этой тары уже в заявке.
const props = defineProps<{ sort: BzSort }>()
const order = useBee22Order()
const tares = computed(() => bzTaresOf(props.sort))
const current = computed(() => order.tareOf(props.sort))
</script>

<template>
  <div class="bz-tare" role="radiogroup" :aria-label="`Куботейнер, ${props.sort.short}`">
    <button
      v-for="t in tares"
      :key="t.kg"
      type="button"
      role="radio"
      :aria-checked="current.kg === t.kg"
      :class="{ 'is-on': current.kg === t.kg }"
      @click="order.setTare(props.sort, t)"
    >
      {{ t.kg }} кг<i v-if="order.qtyOf(props.sort, t)">{{ order.qtyOf(props.sort, t) }}</i>
    </button>
  </div>
</template>

<style lang="scss">
.bz-tare {
  display: inline-grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(76px, auto);
  gap: 3px;
  padding: 3px;
  border-radius: var(--bz-r);
  background: var(--bz-surface);

  button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-height: 34px;
    padding: 0 12px;
    border-radius: 8px;
    color: var(--bz-text);
    font-size: 14px;
    font-weight: 600;
    white-space: nowrap;

    &.is-on {
      background: #fff;
      color: var(--bz-ink);
      box-shadow: 0 1px 3px rgba(43, 38, 20, 0.16);
    }

    i {
      min-width: 18px;
      padding: 0 5px;
      border-radius: 9px;
      background: var(--bz-accent);
      color: var(--bz-ink);
      font-size: 12px;
      font-style: normal;
      line-height: 18px;
      text-align: center;
    }
  }

  @media (max-width: 768px) {
    button {
      min-height: 40px;
    }
  }
}
</style>
