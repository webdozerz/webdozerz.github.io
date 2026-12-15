<script lang="ts" setup>
import { chPath } from '~/utils/cleverhobby'

useSeoMeta({ title: 'О компании — Клевер | Концепт редизайна' })

// Тексты страниц «О компании» и «Наши призы и награды» оригинала
const values = [
  'внимание к творческому и эстетическому развитию ребёнка',
  'креативность и увлечённость команды',
  'понимание потребителя',
  'нацеленность на достижение высоких результатов и стабильный рост',
  'технологичность бизнес-процессов',
  'тесное взаимодействие с поставщиками и партнёрами',
]
const feats = [
  {
    t: 'Высокий эстетический уровень',
    d: 'В компании работают люди с художественно-педагогическим образованием. Картинки подобраны так, чтобы они были интересны и развивали художественный вкус ребёнка.',
  },
  {
    t: 'Методическая значимость',
    d: 'Наборы охватывают три области творчества: аппликацию, оригами и рукоделие. Сложность техники соответствует возрасту: старше 3 лет, старше 5, старше 8, а также старше 10 лет и взрослые.',
  },
  {
    t: 'Разнообразие материалов',
    d: 'Цветной и золотой картон, бархатная бумага, калька, объёмное волокно, искусственная кожа, глазки с подвижными зрачками, бисер, бусины, проволока, пряжа, ленты, нити, двусторонний тонкий и объёмный скотч.',
  },
  {
    t: 'Всё включено',
    d: 'Клевер первым на российском рынке стал комплектовать наборы картонными рамками и двусторонним скотчем вместо клея. Картину можно сразу повесить на стену, открытку — подарить, украшения — носить, игрушкой — играть.',
  },
]
const awards = [
  { y: '2019', t: '«Золотой медвежонок», I место в номинации «Лучшие товары для хобби и творчества» — техника «Антистресс-декор стикеры»' },
  { y: '2017', t: '«Золотой медвежонок» в номинации «Лучшие игрушки и игры» — набор «Волшебный лес» из серии «Волшебные фонарики»' },
  { y: '2012', t: '«Выбор детей», призёр в номинации «Разноцветная страна» — набор «Приятного чаепития, мишка!» из серии «Весёлые картинки»' },
  { y: '2012', t: 'Конкурс «Лучшая игра и игрушка», выбор детского жюри — набор «Панда и бабочка»' },
]
</script>

<template>
  <div class="ch-wrap ch-page ch-about">
    <nav class="ch-crumbs" aria-label="Навигация">
      <NuxtLink :to="chPath()">Главная</NuxtLink>
      <span>О компании</span>
    </nav>
    <h1>О компании</h1>
    <p class="ch-lead">
      Компания «Клевер»® основана в 2003 году, чтобы разрабатывать и производить наборы для творчества, в которых соединены методика, высокое качество и
      художественность, и которые полностью укомплектованы всеми нужными материалами.
    </p>

    <section class="ch-sec ch-sec--mid ch-about__two">
      <div>
        <h2>Наши ценности</h2>
        <ul class="ch-prose__list ch-about__values">
          <li v-for="v in values" :key="v">{{ v }}</li>
        </ul>
      </div>
      <div class="ch-about__tape">
        <h2>Вместо клея — скотч</h2>
        <p>
          Клевер первым в России стал комплектовать наборы объёмным скотчем, чтобы картины и открытки получались с 3D-эффектом, и получил на это патент.
          Во всех наборах вместо клея — двусторонний объёмный или тонкий скотч.
        </p>
      </div>
    </section>

    <section class="ch-sec ch-sec--mid">
      <div class="ch-head2"><h2>Чем отличаются наши наборы</h2></div>
      <div class="ch-pros">
        <div v-for="f in feats" :key="f.t" class="ch-pros__item">
          <h3>{{ f.t }}</h3>
          <p>{{ f.d }}</p>
        </div>
      </div>
    </section>

    <section class="ch-sec ch-sec--mid ch-prose">
      <h2>Качество</h2>
      <p>
        Мы контролируем качество и безопасность каждой составляющей. Продукция имеет сертификаты соответствия Таможенного союза (ТР ТС 008/2011 «О
        безопасности игрушек») и зарегистрирована в Едином реестре сертификатов соответствия Росаккредитации. Производство находится в Москве, поэтому
        контролируем его сами. На рабочих местах проведена специальная оценка условий труда (СОУТ).
      </p>
      <NuxtLink :to="chPath('/docs')" class="ch-link">Сертификаты и документы</NuxtLink>
    </section>

    <section class="ch-sec ch-sec--mid">
      <div class="ch-head2"><h2>Призы и награды</h2></div>
      <ul class="ch-awards">
        <li v-for="(a, i) in awards" :key="i">
          <b>{{ a.y }}</b>
          <span>{{ a.t }}</span>
        </li>
      </ul>
      <p class="ch-about__note">Также Клевер — участник рейтинга ТОП-100 АИДТ и программы «Сделано в Москве».</p>
    </section>

    <section class="ch-sec ch-sec--mid">
      <div class="ch-about__cta">
        <div>
          <h2>Спецзаказы, редизайн, СТМ</h2>
          <p>Разработаем набор под ваши требования: усложним или упростим комплектацию, сменим упаковку, добавим ваш логотип.</p>
        </div>
        <NuxtLink :to="chPath('/special')" class="ch-btn ch-btn--line">Условия спецзаказов</NuxtLink>
      </div>
    </section>
  </div>
</template>

<style lang="scss">
.ch .ch-about {
  &__two {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 64px;
    h2 {
      font-size: 30px;
      margin-bottom: 18px;
    }
  }
  &__values {
    font-size: 17px;
  }
  &__tape {
    padding: 40px;
    border-radius: var(--ch-panel);
    background: var(--ch-pale);
    p {
      color: var(--ch-muted);
      font-size: 17px;
    }
  }
  .ch-prose h2 {
    font-size: 30px;
    margin-bottom: 14px;
  }
  .ch-prose .ch-link {
    display: inline-block;
    margin-top: 16px;
  }
  &__note {
    margin-top: 20px;
    color: var(--ch-muted);
  }
  &__cta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 32px;
    padding: 40px;
    border-radius: var(--ch-panel);
    border: 1px solid var(--ch-line);
    h2 {
      font-size: 28px;
    }
    p {
      margin-top: 8px;
      color: var(--ch-muted);
      max-width: 640px;
    }
  }
}
.ch ul.ch-awards {
  display: grid;
  max-width: 920px;
  border-top: 1px solid var(--ch-line);
  li {
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 16px;
    padding: 16px 0;
    border-bottom: 1px solid var(--ch-line);
  }
  b {
    color: var(--ch-berry);
    font-size: 20px;
  }
}
@media (max-width: 989px) {
  .ch .ch-about__two {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
  }
}
@media (max-width: 768px) {
  .ch .ch-about {
    &__tape,
    &__cta {
      padding: 28px 20px;
      border-radius: 24px;
    }
    &__cta {
      flex-direction: column;
      align-items: stretch;
    }
    &__two h2,
    .ch-prose h2 {
      font-size: 26px;
    }
  }
  .ch ul.ch-awards li {
    grid-template-columns: 56px minmax(0, 1fr);
  }
}
</style>
