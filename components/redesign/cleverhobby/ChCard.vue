<script lang="ts" setup>
import { chAgeShort, chImg, chLabels, chPath, chSection, type ChProduct } from '~/utils/cleverhobby'

// K34 «Коробка на полке»: упаковка на бледной подложке, артикул, название, возраст и размер изделия. Цен у оригинала нет.
const props = defineProps<{ p: ChProduct; sec?: boolean }>()
const label = computed(() => chLabels.find((l) => props.p.lab.includes(l.v))?.one)
const res = computed(() => (props.p.res && props.p.res.length <= 22 ? props.p.res : ''))
</script>

<template>
  <NuxtLink :to="chPath(`/nabor/${p.id}`)" class="ch-card">
    <span class="ch-card__ph">
      <img :src="chImg(p.img)" :alt="p.t" loading="lazy" width="300" height="400" />
      <span v-if="label" class="ch-card__lab">{{ label }}</span>
    </span>
    <span class="ch-card__art">{{ p.art }}<template v-if="sec"> · {{ chSection(p.sec)?.n }}</template></span>
    <span class="ch-card__n">{{ p.n }}</span>
    <span class="ch-card__meta">
      <b v-if="p.age">{{ chAgeShort(p.age) }}</b>
      <span v-if="res">изделие {{ res }}</span>
    </span>
  </NuxtLink>
</template>
