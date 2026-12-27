<script lang="ts" setup>
import { stcCourseDocs, stcCourses } from '~/utils/startCollege'
import { useStcUi } from '~/composables/useStartCollege'
import ScDocs from '~/components/redesign/start-college/ScDocs.vue'
useSeoMeta({ title: 'Курсы — СтАрт-Колледж | Концепт редизайна' })
const ui = useStcUi()
const total = stcCourses.reduce((a, g) => a + g.items.length, 0)
</script>

<template>
  <div class="stc-wrap stc-page">
    <h1 class="stc-h1">Курсы</h1>
    <p class="stc-lead stc-kurs__lead">{{ total }} программ для взрослых и детей</p>
    <section v-for="g in stcCourses" :key="g.n" class="stc-kurs">
      <h2 class="stc-h2">{{ g.n }}</h2>
      <ul>
        <li v-for="c in g.items" :key="c.n">
          <span class="stc-h3">{{ c.n }}</span>
          <a v-if="c.url" :href="c.url" target="_blank" rel="noopener" class="stc-link">Программа</a>
          <button v-else type="button" class="stc-link" @click="ui.call.value = true">Спросить</button>
        </li>
      </ul>
    </section>
    <section class="stc-kurs">
      <h2 class="stc-h2">Стоимость и договоры</h2>
      <ScDocs :items="stcCourseDocs" />
    </section>
  </div>
</template>

<style lang="scss">
.stc {
  p.stc-kurs__lead {
    margin-top: 20px;
  }

  .stc-kurs {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
    align-items: start;
    gap: 24px 64px;
    margin-top: 80px;

    .stc-h2 {
      font-size: clamp(25px, 2.4vw, 34px);
    }

    li {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: baseline;
      gap: 24px;
      padding: 20px 0;
      border-bottom: 1px solid var(--stc-line);

      &:first-child {
        padding-top: 4px;
      }
    }

    .stc-docs li {
      display: block;
      padding: 0;
      border: 0;
    }

    li .stc-h3 {
      font-size: 20px;
      line-height: 1.3;
    }

    button {
      padding: 0;
      border: 0;
      background: none;
      cursor: pointer;
    }
  }
}

@media (max-width: 989px) {
  .stc .stc-kurs {
    grid-template-columns: minmax(0, 1fr);
    margin-top: 56px;

    li .stc-h3 {
      font-size: 18px;
    }
  }
}
</style>
