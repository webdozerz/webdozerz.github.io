<script lang="ts" setup>
import { klImg, klPath, klRub } from '~/utils/pchelaru'
import KlForm from '~/components/redesign/pchelaru/KlForm.vue'

useSeoMeta({ title: 'Семинары и экскурсии на пасеке | Пасека Калёнова, концепт редизайна' })
const topics = ['Обычная и долгоживущая пчела', 'Правда и мифы о роении', 'Лежаки, стояки и МФУ', 'Производство маточного молочка и маток', 'Многоматочное пчеловодство: варианты и схемы', 'Как получить максимум мёда, который даст природа', 'Рентабельность семьи или экономия времени пчеловода']
</script>

<template>
  <div class="kl-wrap kl-page">
    <div class="kl-page__head">
      <h1 class="kl-h1">Семинары на пасеке</h1>
      <p class="kl-lead">Для начинающих и профессионалов. По субботам в 12 часов: накрываем стол, мёд, блины, чай, а пасека в двадцати метрах.</p>
    </div>
    <img :src="klImg('table.jpg')" alt="Семинар за столом у пасеки" width="1500" height="722" class="kl-photo" />
    <div class="kl-split kl-sec">
      <div class="kl-text">
        <h2 class="kl-h2">О чём говорим</h2>
        <ul class="kl-list"><li v-for="t in topics" :key="t">{{ t }}</li></ul>
        <p>Можно предложить свою тему. Всё показываю на живых семьях, отвечаю на любые вопросы. Книги на семинаре можно купить с автографом.</p>
        <p class="kl-sem__price"><b>{{ klRub(2000) }}</b> с человека, пара {{ klRub(3000) }}</p>
      </div>
      <div class="kl-panel">
        <h2 class="kl-h2 kl-sem__h">Записаться на семинар</h2>
        <KlForm form="seminar" btn="Записаться" subject="Запись на семинар" />
      </div>
    </div>
    <section id="tour" class="kl-sec">
      <div class="kl-page__head">
        <h2 class="kl-h1">Экскурсия на пасеку</h2>
        <p class="kl-lead">Группы от 3 до 20 человек. Приезжайте с семьёй: пчёлы дружелюбные, маски выдаю всем.</p>
      </div>
      <div class="kl-sem__pics">
        <img :src="klImg('seminar.jpg')" alt="Гости в масках у открытого улья" width="1500" height="730" loading="lazy" />
        <img :src="klImg('hands.jpg')" alt="Пчёлы на руке пчеловода" width="1280" height="728" loading="lazy" />
      </div>
      <div class="kl-split kl-sem__tour">
        <div class="kl-text">
          <p>Увидите, как выводят маток и собирают маточное молочко, как рождается пчела, что такое перга, пыльца и нектар. Подержите в руках трутня и выпустите его.</p>
          <p>К ульям можно подойти вплотную или смотреть на работу пчеловода через сетку.</p>
          <p>В конце дегустация: мёд, молочко, прополис, пыльца. Продукты можно купить с собой.</p>
          <NuxtLink :to="klPath('/contacts')" class="kl-link">Как доехать до Гаврилово</NuxtLink>
        </div>
        <div class="kl-panel">
          <h2 class="kl-h2 kl-sem__h">Записаться на экскурсию</h2>
          <KlForm form="tour" btn="Записаться" subject="Запись на экскурсию" />
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss">
.kl {
  .kl-sem__h {
    margin-bottom: 24px;
    font-size: 30px;
  }
  .kl-sem__price {
    color: var(--kl-muted);
    b {
      margin-right: 4px;
      font-size: 36px;
      color: var(--kl-ink);
    }
  }
  .kl-sem__pics {
    display: grid;
    grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
    gap: 24px;
    img {
      width: 100%;
      height: 100%;
      min-height: 0;
      object-fit: cover;
      border-radius: var(--kl-panel);
    }
  }
  .kl-sem__tour {
    margin-top: 56px;
  }
}
@media (max-width: 768px) {
  .kl {
    .kl-sem__pics {
      grid-template-columns: minmax(0, 1fr);
      gap: 12px;
    }
    .kl-sem__tour {
      margin-top: 32px;
    }
  }
}
</style>
