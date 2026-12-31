<script lang="ts" setup>
import { msGoodPath, msMoney, msPic, type MsGood } from '~/utils/22bee2'
import MsQty from './MsQty.vue'

const props = defineProps<{ good: MsGood }>()
const at = ref(0)
const tare = computed(() => props.good.tares[at.value])
const per = computed(() => (props.good.unit === 'кг' ? '/кг' : ''))
</script>

<template>
  <article class="ms-card" :class="{ 'is-out': !good.stock }">
    <NuxtLink :to="msGoodPath(good.id)" class="ms-card__link">
      <span class="ms-card__pic"><img :src="msPic(good.id)" :alt="good.title" width="760" height="760" loading="lazy" /></span>
      <h3>{{ good.short }}</h3>
    </NuxtLink>
    <dl class="ms-card__tiers">
      <div v-for="([from, price], i) in good.tiers" :key="from">
        <dt>{{ good.unit === 'банка' ? 'за банку' : `от ${i === 0 && good.honey ? tare.kg : from} кг` }}</dt>
        <dd>{{ good.unit === 'банка' ? 'от ' : '' }}{{ msMoney(price + tare.add) }}{{ per }}</dd>
      </div>
    </dl>
    <div v-if="good.stock" class="ms-card__buy">
      <div v-if="good.tares.length > 1" class="ms-seg" role="group" aria-label="Куботейнер">
        <button v-for="(t, i) in good.tares" :key="t.kg" type="button" :class="{ on: i === at }" :aria-pressed="i === at" @click="at = i">{{ t.kg }} кг</button>
      </div>
      <MsQty :good="good" :tare="tare" />
    </div>
    <p v-else class="ms-card__out">Нет в наличии</p>
  </article>
</template>
