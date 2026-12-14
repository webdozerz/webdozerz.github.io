<script lang="ts" setup>
import { efImg, efLeft, type EfDesign } from '~/utils/tkelf'
import { useEfStock } from '~/composables/useTkelf'

// K32 «Дизайн с остатком»: фото дизайна 16:10, название, коллекция, остаток на выбранном складе. Цены у оригинала нет.
const props = defineProps<{ d: EfDesign; showCol?: boolean }>()
const emit = defineEmits<{ open: [id: string] }>()
const { wh } = useEfStock()
const left = computed(() => efLeft(props.d, wh.value))
</script>

<template>
  <button type="button" class="ef-dcard" :class="{ 'is-out': !left }" @click="emit('open', d.id)">
    <span class="ef-dcard__ph">
      <img :src="efImg(d.img)" :alt="`Комплект «${d.n}»`" width="800" height="500" loading="lazy" />
    </span>
    <span class="ef-dcard__n">{{ d.n }}</span>
    <span v-if="showCol" class="ef-dcard__col">{{ d.col }}</span>
    <span class="ef-dcard__left">
      <template v-if="left">Осталось <b>{{ left }}</b></template>
      <template v-else>Нет на этом складе</template>
    </span>
  </button>
</template>
