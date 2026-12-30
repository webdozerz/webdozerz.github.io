<script lang="ts" setup>
import { mpAlbums, mpImg } from '~/utils/medpolyana'
import MpIcon from '~/components/redesign/medpolyana/MpIcon.vue'

useSeoMeta({ title: 'Фотогалерея | Медовая поляна, концепт редизайна' })
const all = mpAlbums.flatMap((a) => a.items)
const at = ref(-1)
const box = ref<HTMLElement | null>(null)
const show = (n: string) => {
  at.value = all.findIndex((i) => i[0] === n)
  nextTick(() => box.value?.focus())
}
const step = (d: number) => (at.value = (at.value + d + all.length) % all.length)
const onKey = (e: KeyboardEvent) => {
  if (at.value < 0) return
  if (e.key === 'Escape') at.value = -1
  if (e.key === 'ArrowRight') step(1)
  if (e.key === 'ArrowLeft') step(-1)
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="mp-wrap mp-page">
    <div class="mp-page__head"><h1 class="mp-h1">Фотогалерея</h1></div>
    <section v-for="a in mpAlbums" :key="a.n" class="mp-album">
      <h2 class="mp-h2">{{ a.n }}</h2>
      <div class="mp-album__grid">
        <button v-for="i in a.items" :key="i[0]" type="button" :aria-label="i[1] || a.n" @click="show(i[0])">
          <img :src="mpImg(i[0])" :alt="i[1] || a.n" :width="i[2]" :height="i[3]" loading="lazy" />
          <span v-if="i[1]">{{ i[1] }}</span>
        </button>
      </div>
    </section>
    <div v-if="at >= 0" ref="box" class="mp-light" role="dialog" aria-modal="true" aria-label="Просмотр фото" tabindex="-1" @click.self="at = -1">
      <img :src="mpImg(all[at][0])" :alt="all[at][1]" />
      <p>{{ all[at][1] }} <span>{{ at + 1 }} из {{ all.length }}</span></p>
      <button type="button" class="mp-round mp-light__x" aria-label="Закрыть" @click="at = -1"><MpIcon name="close" /></button>
      <button type="button" class="mp-round mp-light__l" aria-label="Предыдущее фото" @click="step(-1)"><MpIcon name="left" /></button>
      <button type="button" class="mp-round mp-light__r" aria-label="Следующее фото" @click="step(1)"><MpIcon name="right" /></button>
    </div>
  </div>
</template>

<style lang="scss">
.mp {
  .mp-album + .mp-album {
    margin-top: 96px;
  }
  .mp-album__grid {
    columns: 3;
    column-gap: 16px;
    margin-top: 32px;
    button {
      display: block;
      width: 100%;
      margin: 0 0 20px;
      padding: 0;
      break-inside: avoid;
      border: 0;
      border-radius: 20px;
      background: none;
      text-align: left;
      cursor: zoom-in;
    }
    img {
      width: 100%;
      height: auto;
      border-radius: 20px;
    }
    span {
      display: block;
      padding-top: 10px;
      font-size: 15px;
      color: var(--mp-muted);
    }
  }
  .mp-light {
    position: fixed;
    inset: 0;
    z-index: 70;
    display: grid;
    place-content: center;
    justify-items: center;
    gap: 16px;
    padding: 24px;
    background: #0e1a1c;
    color: #fff;
    outline: 0;
    > img {
      max-width: min(1200px, calc(100vw - 48px));
      max-height: calc(100dvh - 140px);
      border-radius: 16px;
    }
    p span {
      margin-left: 12px;
      opacity: 0.65;
    }
    .mp-round {
      position: absolute;
      color: var(--mp-ink);
      background: #fff;
    }
  }
  .mp-light__x {
    top: 20px;
    right: 20px;
  }
  .mp-light__l {
    left: 20px;
    top: calc(50% - 22px);
  }
  .mp-light__r {
    right: 20px;
    top: calc(50% - 22px);
  }
}
@media (max-width: 768px) {
  .mp {
    .mp-album + .mp-album {
      margin-top: 56px;
    }
    .mp-album__grid {
      columns: 2;
      column-gap: 10px;
      button {
        margin-bottom: 14px;
      }
    }
    .mp-light__l,
    .mp-light__r {
      top: auto;
      bottom: 20px;
    }
  }
}
</style>
