<script lang="ts" setup>
// «Наши работы»: их фото установок сеткой, просмотр поверх страницы со стрелками (как colorbox оригинала)
import { mgAsset } from '~/utils/mbgreen'
import { mgWorks } from '~/utils/mbgreen.data'
import MgIcon from '~/components/redesign/mbgreen/MgIcon.vue'

const props = withDefaults(defineProps<{ limit?: number }>(), { limit: 0 })
const list = computed(() => (props.limit ? mgWorks.slice(0, props.limit) : mgWorks))
const open = ref(-1)
const go = (d: number) => {
  open.value = (open.value + d + list.value.length) % list.value.length
}
const onKey = (e: KeyboardEvent) => {
  if (open.value < 0) return
  if (e.key === 'ArrowRight') go(1)
  if (e.key === 'ArrowLeft') go(-1)
  if (e.key === 'Escape') open.value = -1
}
watch(open, (v) => {
  if (import.meta.client) document.documentElement.classList.toggle('mg-lock', v >= 0)
})
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.documentElement.classList.remove('mg-lock')
})
</script>

<template>
  <div>
    <div class="mg-works">
      <button v-for="(w, i) in list" :key="w.img" type="button" :aria-label="`Открыть фото: ${w.t}`" @click="open = i">
        <img :src="mgAsset(w.img)" :alt="w.t" loading="lazy" width="500" height="500" />
      </button>
    </div>
    <div v-if="open >= 0" class="mg-light" role="dialog" aria-modal="true" aria-label="Фото установки" @click.self="open = -1">
      <figure>
        <img :src="mgAsset(list[open].img)" :alt="list[open].t" />
        <figcaption>{{ list[open].t }}</figcaption>
        <div class="mg-light__nav">
          <button type="button" aria-label="Предыдущее фото" @click="go(-1)"><MgIcon name="left" /></button>
          <span>{{ open + 1 }} из {{ list.length }}</span>
          <button type="button" aria-label="Следующее фото" @click="go(1)"><MgIcon name="right" /></button>
          <button type="button" aria-label="Закрыть" @click="open = -1"><MgIcon name="close" /></button>
        </div>
      </figure>
    </div>
  </div>
</template>
