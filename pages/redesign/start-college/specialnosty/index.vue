<script lang="ts" setup>
import { stcMoney, stcPath, stcPrice, stcSpecs } from '~/utils/startCollege'
import ScMark from '~/components/redesign/start-college/ScMark.vue'
useSeoMeta({ title: 'Специальности — СтАрт-Колледж | Концепт редизайна' })
</script>

<template>
  <div class="stc-wrap stc-page">
    <h1 class="stc-h1">Специальности</h1>
    <p class="stc-lead stc-list__lead">
      Принимаем после 9 и 11 класса. Год обучения стоит {{ stcMoney(stcPrice.day) }} очно и {{ stcMoney(stcPrice.mixed) }} очно-заочно, обе формы с применением дистанционных технологий.
    </p>
    <div class="stc-list">
      <article v-for="s in stcSpecs" :key="s.id" class="stc-panel">
        <ScMark :id="s.id" />
        <div>
          <h2 class="stc-h2"><NuxtLink :to="stcPath(`/specialnosty/${s.id}`)">{{ s.n }}</NuxtLink></h2>
          <p class="stc-list__who">{{ s.who }}</p>
          <NuxtLink :to="stcPath(`/specialnosty/${s.id}`)" class="stc-btn stc-btn--main">Узнать</NuxtLink>
        </div>
        <dl>
          <div><dt>Код</dt><dd>{{ s.code }}</dd></div>
          <div><dt>После 9 класса</dt><dd>{{ s.term['9'] }}</dd></div>
          <div><dt>После 11 класса</dt><dd>{{ s.term['11'] }}</dd></div>
          <div><dt>Испытания</dt><dd>{{ s.exam }}</dd></div>
        </dl>
      </article>
    </div>
    <p class="stc-list__more">Ищете короткую программу? <NuxtLink :to="stcPath('/kursy')" class="stc-link">Посмотрите курсы</NuxtLink></p>
  </div>
</template>

<style lang="scss">
.stc {
  .stc-list {
    display: grid;
    gap: 20px;
    margin-top: 48px;

    p.stc-list__who {
      margin: 12px 0 28px;
      color: var(--stc-mute);
    }

    article {
      display: grid;
      grid-template-columns: 112px minmax(0, 1fr) 400px;
      align-items: start;
      gap: 48px;
    }

    dl > div {
      display: grid;
      grid-template-columns: 150px minmax(0, 1fr);
      gap: 16px;
      padding: 12px 0;
      border-bottom: 1px solid var(--stc-line);

      &:first-child {
        padding-top: 0;
      }
    }

    dt {
      color: var(--stc-mute);
    }
  }

  p.stc-list__lead {
    max-width: 760px;
    margin-top: 20px;
  }

  p.stc-list__more {
    margin-top: 40px;
    font-size: 19px;
  }
}

@media (max-width: 1199px) {
  .stc .stc-list article {
    grid-template-columns: 80px minmax(0, 1fr);
    gap: 28px;

    dl {
      grid-column: 1 / -1;
    }
  }
}

@media (max-width: 768px) {
  .stc .stc-list {
    margin-top: 32px;

    article {
      grid-template-columns: minmax(0, 1fr);
    }

    .stc-mark {
      width: 76px;
    }

    dl > div {
      grid-template-columns: 130px minmax(0, 1fr);
    }
  }
}
</style>
