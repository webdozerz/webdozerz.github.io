<script lang="ts" setup>
import { KL_ORIG, klImg } from '~/utils/pchelaru'
import { klAlbums } from '~/utils/pchelaru.data'
import KlIcon from '~/components/redesign/pchelaru/KlIcon.vue'

useSeoMeta({ title: 'Фотогалерея | Пасека Калёнова, концепт редизайна' })
const at = ref<{ a: number; i: number } | null>(null)
const box = ref<HTMLElement | null>(null)
let from: HTMLElement | null = null
const cur = computed(() => (at.value ? klAlbums[at.value.a] : null))
const open = (a: number, e: Event) => {
  from = e.currentTarget as HTMLElement
  at.value = { a, i: 0 }
  nextTick(() => box.value?.focus())
}
const close = () => {
  at.value = null
  from?.focus()
}
const go = (d: number) => {
  if (at.value && cur.value) at.value.i = (at.value.i + d + cur.value.p.length) % cur.value.p.length
}
const key = (e: KeyboardEvent) => {
  if (!at.value) return
  if (e.key === 'Escape') close()
  if (e.key === 'ArrowRight') go(1)
  if (e.key === 'ArrowLeft') go(-1)
}
watch(at, (v) => document.documentElement.classList.toggle('kl-lock', !!v))
onMounted(() => window.addEventListener('keydown', key))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', key)
  document.documentElement.classList.remove('kl-lock')
})
</script>

<template>
  <div class="kl-wrap kl-page">
    <div class="kl-page__head">
      <h1 class="kl-h1">Фотогалерея</h1>
      <p class="kl-lead">Фотографии, которые иллюстрируют главы книг. В концепте по нескольку снимков из каждого альбома, остальные <a :href="`${KL_ORIG}foto`" target="_blank" rel="noopener" class="kl-link">на действующем сайте</a>.</p>
    </div>
    <div class="kl-albums">
      <button v-for="(a, i) in klAlbums" :key="a.n" type="button" @click="open(i, $event)">
        <img :src="klImg(a.p[0].s)" alt="" :width="a.p[0].w" :height="a.p[0].h" loading="lazy" />
        <b>{{ a.n }}</b>
      </button>
    </div>
    <div v-if="at && cur" class="kl-modal kl-light" @mousedown.self="close">
      <div ref="box" class="kl-light__in" role="dialog" aria-modal="true" :aria-label="cur.n" tabindex="-1">
        <img :src="klImg(cur.p[at.i].s)" :alt="`${cur.n}, снимок ${at.i + 1}`" :width="cur.p[at.i].w" :height="cur.p[at.i].h" />
        <div class="kl-light__bar">
          <span>{{ cur.n }}, {{ at.i + 1 }} из {{ cur.p.length }}</span>
          <button type="button" class="kl-round" aria-label="Предыдущий снимок" @click="go(-1)"><KlIcon name="left" /></button>
          <button type="button" class="kl-round" aria-label="Следующий снимок" @click="go(1)"><KlIcon name="right" /></button>
          <button type="button" class="kl-round" aria-label="Закрыть" @click="close"><KlIcon name="close" /></button>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.kl {
  .kl-albums {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 40px 24px;
    button {
      display: block;
      padding: 0;
      border: 0;
      background: none;
      text-align: left;
      cursor: pointer;
      &:hover b {
        color: var(--kl-main);
      }
    }
    img {
      width: 100%;
      height: auto;
      aspect-ratio: 4 / 3;
      object-fit: cover;
      border-radius: var(--kl-r);
    }
    b {
      display: block;
      margin-top: 14px;
      font-size: 18px;
      line-height: 1.35;
    }
  }
  .kl-light__in {
    margin: auto;
    padding: 12px;
    border-radius: var(--kl-r);
    background: #fff;
    outline: 0;
    img {
      width: auto;
      height: auto;
      max-width: 100%;
      max-height: calc(100dvh - 150px);
      margin: 0 auto;
      border-radius: 14px;
    }
  }
  .kl-light__bar {
    display: flex;
    align-items: center;
    gap: 8px;
    padding-top: 12px;
    span {
      margin-right: auto;
      padding-left: 8px;
    }
  }
}
@media (max-width: 768px) {
  .kl .kl-albums {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px 12px;
    b {
      font-size: 16px;
    }
  }
}
</style>
