<script lang="ts" setup>
import { klBooks, klContacts, klImg, klPath, klPic, klProducts, klRub, klSet, klWednesday } from '~/utils/pchelaru'
import { klAnswers, klReviews } from '~/utils/pchelaru.data'
import KlRail from '~/components/redesign/pchelaru/KlRail.vue'
import KlCard from '~/components/redesign/pchelaru/KlCard.vue'

const hive = ['med', 'gomogenat', 'podmor', 'ognevka'].map((id) => klProducts.find((p) => p.id === id)!)
const paket = klProducts.find((p) => p.id === 'pchelopaket')!
const review = klReviews.find((r) => r.n === 'Василий Петрович')!
// На главной одна фраза из письма целиком, само письмо — на странице отзывов
const quote = review.t.match(/Такого обобщающего[^.]*\./)?.[0] ?? review.t
const asked = [1, 6, 4].map((i) => klAnswers[i]!)
const day = ref('')
onMounted(() => (day.value = klWednesday()))
</script>

<template>
  <div class="kl-home">
    <section class="kl-hero">
      <div class="kl-wrap kl-hero__top">
        <h1 class="kl-h1">Пчеловодство как искусство</h1>
        <p>Пасека Дмитрия Калёнова в подмосковном Гаврилово. Здесь выводят маток. Купить можно на любой стадии, от маточного молочка до плодной матки.</p>
      </div>
      <KlRail />
    </section>

    <section class="kl-wrap kl-sec kl-paket">
      <div class="kl-paket__pic"><img :src="klPic('paket')" alt="Пчелопакет на четыре рамки" width="720" height="720" loading="lazy" /></div>
      <div class="kl-text">
        <h2 class="kl-h2">Пчелопакет собираем при вас</h2>
        <p>Осматриваем каждую рамку, находим матку, оцениваем расплод. Если семья не понравилась, открываем следующую. Предоплаты нет: расчёт на пасеке, когда всё проверили.</p>
        <p class="kl-paket__price"><b>{{ klRub(paket.price) }}</b> за четыре рамки. Бывают от трёх до шести.</p>
        <div class="kl-btns">
          <NuxtLink :to="klPath('/product/pchelopaket')" class="kl-btn kl-btn--main">Выбрать пчелопакет</NuxtLink>
          <a :href="klContacts.tel" class="kl-btn kl-btn--soft">Договориться о приезде</a>
        </div>
      </div>
    </section>

    <section class="kl-wrap kl-sec">
      <div class="kl-sec__head">
        <h2 class="kl-h2">Продукты с пасеки</h2>
        <NuxtLink :to="klPath('/shop')" class="kl-link">Весь магазин</NuxtLink>
      </div>
      <div class="kl-grid"><KlCard v-for="p in hive" :key="p.id" :p="p" /></div>
      <p class="kl-wed">
        Вожу в Москву по средам, бесплатно до любой станции метро в пределах Кольцевой линии.<template v-if="day"> Ближайшая среда {{ day }}, с 12 до 14 часов.</template>{{ ' ' }}
        <NuxtLink :to="klPath('/delivery')" class="kl-link">Как договориться о встрече</NuxtLink>
      </p>
    </section>

    <section class="kl-wrap kl-sec">
      <div class="kl-panel kl-books">
        <div>
          <h2 class="kl-h2">Три книги о том, как устроена пчелиная семья</h2>
          <ul class="kl-rows">
            <li v-for="b in klBooks" :key="b.id">
              <NuxtLink :to="klPath(`/books/${b.id}`)"><span>{{ b.n }}<small>{{ b.no }}</small></span><b>{{ klRub(b.price) }}</b></NuxtLink>
            </li>
          </ul>
          <NuxtLink :to="klPath('/books/all')" class="kl-btn kl-btn--main">Все три за {{ klRub(klSet.price) }}</NuxtLink>
        </div>
        <img :src="klPic('trio')" alt="Три книги серии «Пчеловодство как искусство соблюдения пропорций»" width="1600" height="992" loading="lazy" />
      </div>
    </section>

    <section class="kl-wrap kl-sec">
      <h2 class="kl-h2 kl-visit__h">Приезжайте на пасеку</h2>
      <div class="kl-visit">
        <NuxtLink :to="klPath('/seminars')">
          <img :src="klImg('table.jpg')" alt="Семинар за столом в саду у пасеки" width="1500" height="722" loading="lazy" />
          <h3>Семинары для пчеловодов</h3>
          <p>По субботам в 12 часов, за столом с мёдом, блинами и чаем. Ульи в двадцати метрах. {{ klRub(2000) }} с человека, пара {{ klRub(3000) }}.</p>
        </NuxtLink>
        <NuxtLink :to="{ path: klPath('/seminars'), hash: '#tour' }">
          <img :src="klImg('seminar.jpg')" alt="Гости в масках у ульев" width="1500" height="730" loading="lazy" />
          <h3>Экскурсии для семей и групп</h3>
          <p>От трёх до двадцати человек. Маски выдаю всем, пчёлы дружелюбные. Попробуете мёд, молочко, прополис и пыльцу.</p>
        </NuxtLink>
      </div>
    </section>

    <section class="kl-wrap kl-sec">
      <div class="kl-solid">
        <div>
          <h2 class="kl-h2">Ежедневные консультации в проекте «Пчеловодство»</h2>
          <p>Больше 300 публикаций, видео и тексты, многие бесплатно.</p>
        </div>
        <div class="kl-btns">
          <a :href="klContacts.sponsr" target="_blank" rel="noopener" class="kl-btn kl-btn--white">Проект на Sponsr</a>
          <a :href="klContacts.boosty" target="_blank" rel="noopener" class="kl-btn kl-btn--white">Проект на Boosty</a>
        </div>
      </div>
    </section>

    <section class="kl-wrap kl-sec kl-ask">
      <div>
        <h2 class="kl-h2">Спроси Калёнова</h2>
        <p class="kl-lead">Отвечаю на вопросы пчеловодов с 2013 года.</p>
        <NuxtLink :to="klPath('/ask')" class="kl-btn kl-btn--main">Задать вопрос</NuxtLink>
      </div>
      <div>
        <article v-for="x in asked" :key="x.d" class="kl-qa">
          <h3>{{ x.q }}</h3>
          <p>{{ x.a }}</p>
        </article>
      </div>
    </section>

    <section class="kl-wrap kl-sec">
      <figure class="kl-quote">
        <blockquote>{{ quote }}</blockquote>
        <figcaption>{{ review.n }}, {{ review.d }}. <NuxtLink :to="klPath('/reviews')" class="kl-link">Все отзывы о книгах</NuxtLink></figcaption>
      </figure>
    </section>
  </div>
</template>

<style lang="scss">
.kl {
  .kl-hero {
    padding: 52px 0 40px;
    background: var(--kl-pale);
  }
  .kl-hero__top {
    display: grid;
    grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
    align-items: end;
    gap: 48px;
    margin-bottom: 36px;
    p {
      font-size: 17px;
    }
  }
  .kl-paket {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: center;
    gap: 72px;
  }
  .kl-paket__pic {
    display: grid;
    place-items: center;
    border-radius: var(--kl-panel);
    background: var(--kl-pale);
    img {
      width: 84%;
      height: auto;
    }
  }
  .kl-paket__price {
    color: var(--kl-muted);
    b {
      margin-right: 4px;
      font-size: 28px;
      color: var(--kl-ink);
    }
  }
  .kl-wed {
    margin-top: 48px;
    font-size: 18px;
    max-width: 74ch;
  }
  .kl-books {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr);
    align-items: center;
    gap: 32px;
    img {
      width: 108%;
      max-width: none;
      height: auto;
    }
    .kl-rows {
      margin: 28px 0 32px;
      --kl-line: #cfdcea;
    }
    .kl-rows span {
      font-size: 18px;
    }
  }
  .kl-visit__h {
    margin-bottom: 40px;
  }
  .kl-visit {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 24px;
    a {
      text-decoration: none;
    }
    img {
      width: 100%;
      height: auto;
      aspect-ratio: 3 / 2;
      object-fit: cover;
      border-radius: var(--kl-panel);
    }
    h3 {
      margin-top: 24px;
      font-size: 26px;
    }
    a:hover h3 {
      color: var(--kl-main);
    }
    p {
      margin-top: 10px;
      max-width: 54ch;
      color: var(--kl-muted);
    }
  }
  .kl-solid .kl-btns {
    justify-content: flex-end;
    .kl-btn {
      margin: 0;
    }
  }
  .kl-solid p {
    margin-top: 16px;
  }
  .kl-ask {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.8fr);
    gap: 72px;
    .kl-lead {
      margin: 16px 0 28px;
    }
    .kl-qa:first-child {
      padding-top: 0;
      border-top: 0;
    }
  }
  .kl-quote {
    max-width: 1080px;
    blockquote {
      font-size: clamp(20px, 2vw, 28px);
      font-weight: 500;
      line-height: 1.4;
      letter-spacing: -0.015em;
    }
    figcaption {
      margin-top: 24px;
      color: var(--kl-muted);
    }
  }
}
@media (max-width: 989px) {
  .kl {
    .kl-hero__top,
    .kl-paket,
    .kl-books,
    .kl-ask {
      grid-template-columns: minmax(0, 1fr);
      gap: 28px;
    }
    .kl-books img {
      order: -1;
      width: 100%;
    }
    .kl-solid .kl-btns {
      justify-content: flex-start;
    }
  }
}
@media (max-width: 768px) {
  .kl {
    .kl-hero {
      padding: 28px 0 16px;
    }
    .kl-hero__top {
      gap: 12px;
      margin-bottom: 24px;
      p {
        font-size: 16px;
        line-height: 1.45;
      }
    }
    .kl-visit {
      grid-template-columns: minmax(0, 1fr);
      gap: 40px;
      h3 {
        margin-top: 18px;
        font-size: 22px;
      }
    }
    .kl-visit__h {
      margin-bottom: 24px;
    }
    .kl-wed {
      margin-top: 32px;
      font-size: 16px;
    }
  }
}
</style>
