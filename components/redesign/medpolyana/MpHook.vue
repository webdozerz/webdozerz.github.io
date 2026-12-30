<script lang="ts" setup>
// Первый экран: покупатель собирает их подарочную башню из четырёх сортов
import { mpImg, mpSorts } from '~/utils/medpolyana'
import { useMpForm } from '~/composables/useMedpolyana'
import MpTower from './MpTower.vue'

const form = useMpForm()
const tiers = ref([0, 1, 2, 3])
const sorts = computed(() => tiers.value.map((t) => mpSorts[t].id))
const names = ['Верхняя', 'Вторая', 'Третья', 'Нижняя']

const set = (i: number, s: number) => {
  tiers.value = tiers.value.map((t, n) => (n === i ? s : t))
}
// Нажатие на баночку меняет сорт на следующий
const next = (i: number) => set(i, (tiers.value[i] + 1) % mpSorts.length)
const order = () => form.ask(`Подарочный набор башней, сверху вниз: ${tiers.value.map((t) => mpSorts[t].n.toLowerCase()).join(', ')}.`)
</script>

<template>
  <section class="mp-hook" aria-label="Соберите подарочный набор">
    <img class="mp-hook__bg" :src="mpImg('field')" alt="Наша пасека: ульи на поляне у леса" width="1920" height="1440" />
    <div class="mp-hook__tower">
      <MpTower :sorts="sorts" twine pick @pick="next" />
    </div>
    <div class="mp-hook__card">
      <h2>Соберите набор</h2>
      <p>Выберите мёд для каждой баночки.</p>
      <ul class="mp-hook__tiers">
        <li v-for="(t, i) in tiers" :key="i">
          <span>{{ names[i] }}<b>{{ mpSorts[t].n }}</b></span>
          <span class="mp-hook__dots">
            <button
              v-for="(s, n) in mpSorts"
              :key="s.id"
              type="button"
              :style="{ '--c': s.color }"
              :class="{ on: n === t }"
              :aria-label="`${names[i]} баночка: ${s.n}`"
              :aria-pressed="n === t"
              :title="s.n"
              @click="set(i, n)"
            />
          </span>
        </li>
      </ul>
      <div class="mp-hook__foot">
        <b>от 900 ₽</b>
        <button type="button" class="mp-btn mp-btn--main" @click="order">Заказать набор</button>
      </div>
    </div>
  </section>
</template>

<style lang="scss">
.mp .mp-hook {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 400px;
  gap: 32px;
  align-items: center;
  min-height: 600px;
  padding: 32px;
  border-radius: var(--mp-panel);
  overflow: hidden;
  background: #9cc3d8;

  .mp-hook__bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 78%;
  }
  .mp-hook__tower {
    position: relative;
    width: min(100%, 340px);
    margin: 0 auto;
  }
  .mp-hook__card {
    position: relative;
    padding: 32px;
    border-radius: 24px;
    background: #fff;
    h2 {
      font-size: 28px;
    }
    > p {
      margin-top: 8px;
      color: var(--mp-muted);
    }
  }
  ul.mp-hook__tiers {
    list-style: none;
    margin: 20px 0 24px;
    padding: 0;
    li {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 0;
      border-top: 1px solid var(--mp-line);
    }
    li > span:first-child {
      font-size: 13px;
      color: var(--mp-muted);
    }
    b {
      display: block;
      font-size: 16px;
      font-weight: 450;
      color: var(--mp-ink);
    }
  }
  .mp-hook__dots {
    display: flex;
    gap: 4px;
    button {
      width: 40px;
      height: 40px;
      padding: 6px;
      border: 2px solid transparent;
      border-radius: 50%;
      background: var(--c) content-box;
      cursor: pointer;
      &::before {
        content: '';
        display: block;
        height: 100%;
        border-radius: 50%;
        background: var(--c);
      }
      background: none;
      &.on {
        border-color: var(--mp-ink);
      }
    }
  }
  .mp-hook__foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    b {
      font-size: 24px;
      font-weight: 500;
      white-space: nowrap;
    }
  }
}
@media (max-width: 989px) {
  .mp .mp-hook {
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
    min-height: 0;
    padding: 20px 12px 12px;
    background: var(--mp-pale);
    .mp-hook__bg {
      bottom: auto;
      height: 500px;
      object-position: 50% 100%;
    }
    .mp-hook__tower {
      width: 280px;
    }
  }
}
@media (max-width: 576px) {
  .mp .mp-hook .mp-hook__bg {
    height: 420px;
  }
  .mp .mp-hook .mp-hook__tower {
    width: 224px;
  }
  .mp .mp-hook .mp-hook__card {
    padding: 24px 20px 20px;
  }
  .mp .mp-hook .mp-hook__foot .mp-btn {
    padding: 0 22px;
  }
}
</style>
