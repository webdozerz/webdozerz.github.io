<script lang="ts" setup>
// Логотип «Клевер» повторён вектором: у оригинала JPG 222×53 на градиенте, он не вырезается и мылится.
// Те же элементы: трилистник из сердечек, тонкая надпись «kлеvер» и «ХОББИ НАБОРЫ» на розовой полосе.
const leaf = 'M0 0C-9-6-11-13-8-17-5-21 0-19 0-15 0-19 5-21 8-17 11-13 9-6 0 0Z'
</script>

<template>
  <span class="ch-mark">
    <svg class="ch-mark__clover" viewBox="-22 -22 44 44" aria-hidden="true">
      <path :d="leaf" transform="rotate(-35)" />
      <path :d="leaf" transform="rotate(85)" />
      <path :d="leaf" transform="rotate(205)" />
    </svg>
    <span class="ch-mark__text">
      <span class="ch-mark__word">kлеvер</span>
      <span class="ch-mark__sub">хобби наборы</span>
    </span>
  </span>
</template>

<style lang="scss">
.ch .ch-mark {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #0b8a46;
  &__clover {
    width: 46px;
    height: 46px;
    flex: none;
    fill: currentColor;
  }
  &__text {
    display: grid;
    justify-items: start;
  }
  &__word {
    font-family: 'Comfortaa', 'Nunito Sans', sans-serif;
    font-size: 36px;
    font-weight: 500;
    line-height: 0.95;
    letter-spacing: -0.01em;
  }
  &__sub {
    margin-top: 3px;
    padding: 1px 8px 1px 9px;
    border-radius: 999px;
    background: #fbd2ec;
    font-size: 10px;
    font-weight: 600;
    line-height: 1.5;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    white-space: nowrap;
  }
}
@media (max-width: 1400px) {
  .ch .ch-mark {
    &__clover {
      width: 40px;
      height: 40px;
    }
    &__word {
      font-size: 32px;
    }
  }
}
@media (max-width: 768px) {
  .ch .ch-mark {
    gap: 6px;
    &__clover {
      width: 34px;
      height: 34px;
    }
    &__word {
      font-size: 27px;
    }
    &__sub {
      font-size: 8px;
      padding: 0 6px 0 7px;
    }
  }
}
</style>
