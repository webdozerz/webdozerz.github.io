<script lang="ts" setup>
// K35 «Проект с номером»: фото 4:5, номер проекта их скобками, название, форма · размер · год, число фото
import { dnImg, dnMeta, dnPath, dnShort, type DnProject } from '~/utils/donator'
const props = defineProps<{ p: DnProject }>()
</script>

<template>
  <NuxtLink :to="dnPath(`/project/${props.p.id}`)" class="dn-card">
    <span class="dn-card__ph">
      <img :src="dnImg(props.p.pics[0])" :alt="props.p.title" width="400" height="500" loading="lazy" />
    </span>
    <span class="dn-card__num">({{ props.p.num }})<small>{{ props.p.total }} фото</small></span>
    <span class="dn-card__t">{{ dnShort(props.p.title) }}</span>
    <span v-if="dnMeta(props.p)" class="dn-card__meta">{{ dnMeta(props.p) }}</span>
  </NuxtLink>
</template>
