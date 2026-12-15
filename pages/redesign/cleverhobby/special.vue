<script lang="ts" setup>
import { chContacts, chPath, chTel } from '~/utils/cleverhobby'

useSeoMeta({ title: 'Спецзаказы, редизайн, СТМ — Клевер | Концепт редизайна' })

// Примеры со страницы оригинала «Спецзаказы, редизайн, СТМ»
const cases = [
  { t: 'Редизайн самого набора', d: 'Набор «Давай играть, щенок» в летнем дизайне и «Собачка и игрушки» — в зимнем и в эконом-упаковке.' },
  { t: 'Дешевле комплектация', d: '«Барашек и синичка» в коробке и «Фигурка из помпона» в недорогом пенале — для сборных подарков к Новому году.' },
  { t: 'Набор из нескольких', d: 'Четыре открытки «Первые открытки» и мини-открытка «Шарики» в пакете с европодвесом.' },
  { t: 'Дороже упаковка', d: '«Пёс из помпона» в плоском евроконверте и подарочная коробка «Собака» к Новому году собаки с зимними мотивами.' },
  { t: 'Дешевле упаковка', d: 'Набор «Розовый цветок» в коробке и в пакете с европодвесом.' },
]
</script>

<template>
  <div class="ch-wrap ch-page">
    <nav class="ch-crumbs" aria-label="Навигация">
      <NuxtLink :to="chPath()">Главная</NuxtLink>
      <span>Спецзаказы, редизайн, СТМ</span>
    </nav>
    <h1>Индивидуальные и спецзаказы</h1>
    <p class="ch-lead">
      С 2003 года мы разрабатываем и производим наборы для творчества на своей базе в России, поэтому быстро меняем выпускаемые наборы под требования
      заказчика.
    </p>

    <section class="ch-sec ch-sec--mid ch-prose">
      <p>
        Можем усложнить комплектацию и собрать набор из нескольких в большой подарочной упаковке. Можем упростить её или взять более экономичную
        упаковку — набор станет дешевле и привлекательнее по цене для покупателя.
      </p>
      <p>
        У нас большой опыт редизайна деталей и упаковки: добавим логотип заказчика (СТМ) или изменим название набора. Новый макет подготовим в короткие
        сроки и согласуем все изменения.
      </p>
    </section>

    <section class="ch-sec ch-sec--mid">
      <div class="ch-head2"><h2>Что мы уже делали</h2></div>
      <div class="ch-pros">
        <div v-for="c in cases" :key="c.t" class="ch-pros__item">
          <h3>{{ c.t }}</h3>
          <p>{{ c.d }}</p>
        </div>
      </div>
    </section>

    <section class="ch-sec ch-sec--mid">
      <div class="ch-panel ch-special__cta">
        <div>
          <h2>Обсудить спецзаказ</h2>
          <p>Условия разработки индивидуальных наборов и наборов под СТМ расскажем по телефону или почте.</p>
        </div>
        <div class="ch-special__go">
          <a :href="chTel(chContacts.phone)" class="ch-btn ch-btn--main">{{ chContacts.phone }}</a>
          <a :href="`mailto:${chContacts.email}`" class="ch-btn ch-btn--line">{{ chContacts.email }}</a>
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss">
.ch .ch-special {
  &__cta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 32px;
    h2 {
      font-size: 32px;
    }
    p {
      margin-top: 8px;
      color: var(--ch-muted);
    }
  }
  &__go {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }
}
@media (max-width: 989px) {
  .ch .ch-special__cta {
    flex-direction: column;
    align-items: flex-start;
  }
}
@media (max-width: 768px) {
  .ch .ch-special {
    &__cta h2 {
      font-size: 26px;
    }
    &__go {
      width: 100%;
      .ch-btn {
        flex: 1 1 100%;
      }
    }
  }
}
</style>
