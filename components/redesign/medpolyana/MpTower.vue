<script lang="ts" setup>
// Их набор: шестигранные баночки друг на друге, перевязанные бечёвкой. Одна баночка — картинка сорта в карточке.
// Баночки — рендеры: jar-<сорт> с этикеткой на крышке, tier-<сорт> для нижних ярусов.
import { mpImgDir, mpSorts } from '~/utils/medpolyana'

const props = withDefaults(defineProps<{ sorts: string[]; twine?: boolean; pick?: boolean }>(), { twine: false, pick: false })
const emit = defineEmits<{ pick: [i: number] }>()

// Снизу вверх: верхняя баночка закрывает середину крышки под собой
const tiers = computed(() => props.sorts.map((id, i) => ({ i, src: `${mpImgDir}/${i ? 'tier' : 'jar'}-${id}.webp` })).reverse())
// Сорта грузим заранее, чтобы замена не моргала
onMounted(() => {
  if (props.pick) mpSorts.forEach((s) => ['jar', 'tier'].forEach((k) => (new Image().src = `${mpImgDir}/${k}-${s.id}.webp`)))
})
</script>

<template>
  <span class="mp-tower" :class="{ 'mp-tower--set': twine }">
    <template v-if="twine">
      <img v-for="t in tiers" :key="t.i" class="mp-tower__tier" :src="t.src" alt="" width="800" height="608" :style="{ '--i': t.i }" />
      <img class="mp-tower__twine" :src="`${mpImgDir}/twine.webp`" alt="Подарочный набор: четыре баночки мёда, перевязанные бечёвкой" width="800" height="1232" />
      <template v-if="pick">
        <span v-for="t in tiers" :key="`p${t.i}`" class="mp-tower__hit" :class="{ 'mp-tower__hit--top': !t.i }" :style="{ '--i': t.i }" @click="emit('pick', t.i)" />
      </template>
    </template>
    <img v-else :src="tiers[0].src" alt="" width="800" height="608" loading="lazy" />
  </span>
</template>

<style lang="scss">
.mp .mp-tower {
  position: relative;
  display: block;
  width: 100%;
  &::before {
    content: '';
    position: absolute;
    left: 2%;
    right: 2%;
    bottom: 3%;
    height: 30%;
    border-radius: 50%;
    background: radial-gradient(closest-side, rgb(20 32 30 / 42%), rgb(20 32 30 / 0%));
  }
  img {
    position: relative;
    display: block;
    width: 100%;
    height: auto;
  }
  &--set {
    aspect-ratio: 800 / 1232;
    &::before {
      left: -4%;
      right: -4%;
      bottom: 0;
      height: 17%;
      background: radial-gradient(closest-side, rgb(14 24 10 / 70%), rgb(14 24 10 / 0%));
    }
    /* шаг яруса 179,3 px при ширине кадра 800 */
    img.mp-tower__tier {
      position: absolute;
      left: 0;
      top: calc((114.4% + 179.3% * var(--i)) / 12.32);
    }
    img.mp-tower__twine {
      position: absolute;
      inset: 0;
    }
  }
  .mp-tower__hit {
    position: absolute;
    left: 10%;
    right: 10%;
    top: calc((462% + 179.3% * var(--i)) / 12.32);
    height: calc(179.3% / 12.32);
    cursor: pointer;
    /* у верхней баночки нажимается и крышка целиком */
    &--top {
      top: calc(200% / 12.32);
      height: calc(441% / 12.32);
    }
  }
}
</style>
