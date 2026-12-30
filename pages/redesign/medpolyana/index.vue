<script lang="ts" setup>
import { mpByCat, mpContacts, mpImg, mpPath, mpProduct } from '~/utils/medpolyana'
import { mpReviews } from '~/utils/medpolyana.data'
import MpHook from '~/components/redesign/medpolyana/MpHook.vue'
import MpCard from '~/components/redesign/medpolyana/MpCard.vue'
import MpForm from '~/components/redesign/medpolyana/MpForm.vue'

const sorts = ['lipovyy', 'tsvetochnyy', 'lugovoy', 'grechishnyy', 'tayozhnyy', 'raznotravye'].map((i) => mpProduct(i)!)
const bee = mpByCat('bee')
const reviews = ['Любовь', 'Владимир', 'Михаил'].map((n) => mpReviews.find((r) => r.n === n)!)
</script>

<template>
  <div>
    <div class="mp-wrap">
      <div class="mp-hero">
        <h1 class="mp-h1">Мёд с семейной пасеки</h1>
        <p>Пасека в липовом лесу на берегу Павловского водохранилища. Привозим мёд в Уфу и отправляем по России.</p>
      </div>
      <MpHook />
    </div>

    <section class="mp-wrap mp-sec">
      <div class="mp-sec__head">
        <h2 class="mp-h2">Наш мёд</h2>
        <NuxtLink :to="mpPath('/prices')" class="mp-link">Все цены</NuxtLink>
      </div>
      <div class="mp-grid"><MpCard v-for="p in sorts" :key="p.id" :p="p" /></div>
    </section>

    <section class="mp-wrap mp-sec mp-duo">
      <NuxtLink :to="mpPath('/product/v-ramke')">
        <img :src="mpImg('comb')" alt="Запечатанная рамка с липовым мёдом" width="1400" height="1050" loading="lazy" />
        <h3>Липовый мёд в рамке</h3>
        <p>Прямо в сотах, как его запечатали пчёлы. 2 000 ₽ за 1 кг, рамка весит 1,8–2 кг.</p>
      </NuxtLink>
      <NuxtLink :to="mpPath('/product/nabory')">
        <img :src="mpImg('gift-box')" alt="Деревянная коробка с четырьмя баночками мёда" width="960" height="935" loading="lazy" />
        <h3>Подарочные наборы</h3>
        <p>Башней или в деревянной коробке с нашим именем. От 900 ₽.</p>
      </NuxtLink>
    </section>

    <section class="mp-wrap mp-sec">
      <div class="mp-place">
        <img :src="mpImg('sunset')" alt="Медовая поляна на закате" width="1280" height="960" loading="lazy" />
        <div>
          <h2>50 км до ближайших полей</h2>
          <p>Вокруг только липовый лес и вода, рядом нет ни сельхозполей, ни крупных посёлков. Поэтому мёд получается экологически чистым.</p>
        </div>
      </div>
    </section>

    <section class="mp-wrap mp-sec mp-split">
      <img :src="mpImg('pollen')" alt="Пыльца, чай и книга на деревянной доске" width="1400" height="1048" loading="lazy" />
      <div>
        <h2 class="mp-h2">Не только мёд</h2>
        <ul class="mp-rows">
          <li v-for="p in bee" :key="p.id">
            <NuxtLink :to="mpPath(`/product/${p.id}`)">
              <span>{{ p.n }}<small>{{ p.short }}</small></span>
              <b>{{ p.price }}<small>{{ p.unit }}</small></b>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <section class="mp-wrap mp-sec mp-split mp-split--rev">
      <div>
        <h2 class="mp-h2">Александр и Полина</h2>
        <p class="mp-lead">Это мы. Пасека находится вдали от города, но мы всегда можем вас принять в Уфе: ТЦ «Центральный», Цюрупы, 97.</p>
        <div class="mp-actions">
          <NuxtLink :to="mpPath('/about')" class="mp-btn mp-btn--soft">О пасеке</NuxtLink>
          <NuxtLink :to="mpPath('/photo')" class="mp-btn mp-btn--soft">Фотогалерея</NuxtLink>
        </div>
      </div>
      <img class="mp-family" :src="mpImg('family-close')" alt="Александр и Полина у ульев" width="1400" height="1120" loading="lazy" />
    </section>

    <section class="mp-wrap mp-sec">
      <div class="mp-sec__head">
        <h2 class="mp-h2">Что говорят о мёде</h2>
        <NuxtLink :to="mpPath('/reviews')" class="mp-link">Все {{ mpReviews.length }} отзывов</NuxtLink>
      </div>
      <div class="mp-quotes">
        <figure v-for="r in reviews" :key="r.n">
          <blockquote>{{ r.t }}</blockquote>
          <figcaption>{{ r.n }}, {{ r.d.slice(-4) }}</figcaption>
        </figure>
      </div>
    </section>

    <section class="mp-wrap mp-sec mp-split">
      <img :src="mpImg('queens')" alt="Клеточки с пчеломатками" width="1300" height="818" loading="lazy" />
      <div>
        <h2 class="mp-h2">Пчеловодам</h2>
        <p class="mp-lead">Пчелопакет на 4 рамки за 4 500 ₽. Матки карника: плодная 1 000 ₽, неплодная 500 ₽.</p>
        <div class="mp-actions">
          <NuxtLink :to="mpPath('/product/pchelopaket')" class="mp-btn mp-btn--soft">Пчелопакеты</NuxtLink>
          <NuxtLink :to="mpPath('/product/pchelomatki')" class="mp-btn mp-btn--soft">Пчеломатки</NuxtLink>
        </div>
      </div>
    </section>

    <section class="mp-wrap mp-sec">
      <div class="mp-solid">
        <h2 class="mp-h2">От 3 литров мёда в центр Уфы и Дёму доставим бесплатно</h2>
        <div>
          <p>Центр считаем до Дома Печати. В Черниковку и Затон отправим курьером Яндекса, по России Почтой, СДЭК или КИТ.</p>
          <NuxtLink :to="mpPath('/delivery')" class="mp-btn mp-btn--white">Условия доставки</NuxtLink>
        </div>
      </div>
    </section>

    <section class="mp-wrap mp-sec mp-split mp-ask">
      <div>
        <h2 class="mp-h2">Напишите, какой мёд вам нужен</h2>
        <p class="mp-lead">Или приходите: {{ mpContacts.place }}, {{ mpContacts.address }}. {{ mpContacts.hours }}.</p>
        <p class="mp-ask__tel"><a :href="mpContacts.tel">{{ mpContacts.phone }}</a></p>
        <NuxtLink :to="mpPath('/contacts')" class="mp-link">Показать на карте</NuxtLink>
      </div>
      <MpForm />
    </section>
  </div>
</template>

<style lang="scss">
.mp {
  .mp-hero {
    display: grid;
    grid-template-columns: minmax(0, 1.9fr) minmax(0, 1fr);
    gap: 48px;
    align-items: end;
    padding: 32px 0 32px;
  }
  .mp-duo {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px;
    a {
      text-decoration: none;
    }
    img {
      width: 100%;
      height: auto;
      aspect-ratio: 5 / 4;
      object-fit: cover;
      border-radius: var(--mp-panel);
    }
    h3 {
      margin-top: 24px;
      font-size: 28px;
    }
    p {
      margin-top: 10px;
      max-width: 46ch;
      color: var(--mp-muted);
    }
  }
  .mp-place {
    position: relative;
    border-radius: var(--mp-panel);
    overflow: hidden;
    img {
      width: 100%;
      height: 640px;
      object-fit: cover;
      object-position: 50% 70%;
    }
    > div {
      position: absolute;
      left: 56px;
      right: 56px;
      bottom: 48px;
      display: flex;
      align-items: end;
      justify-content: space-between;
      gap: 48px;
      color: #fff;
    }
    h2 {
      max-width: 11ch;
      font-size: clamp(38px, 4.8vw, 68px);
      color: #fff;
    }
    p {
      max-width: 44ch;
      font-size: 17px;
    }
  }
  .mp-split {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 72px;
    align-items: center;
    > img {
      width: 100%;
      height: auto;
      aspect-ratio: 5 / 4;
      object-fit: cover;
      border-radius: var(--mp-panel);
    }
    .mp-lead,
    ul.mp-rows {
      margin-top: 24px;
    }
  }
  .mp-family {
    object-position: 50% 50%;
  }
  .mp-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 32px;
  }
  .mp-quotes {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 48px;
    blockquote {
      font-size: 22px;
      line-height: 1.4;
      letter-spacing: -0.01em;
    }
    figcaption {
      margin-top: 20px;
      color: var(--mp-muted);
    }
  }
  .mp-ask {
    align-items: start;
  }
  .mp-ask__tel {
    margin: 32px 0 12px;
    font-size: 30px;
    font-weight: 450;
    a {
      text-decoration: none;
      white-space: nowrap;
    }
  }
}
@media (max-width: 989px) {
  .mp {
    .mp-hero,
    .mp-split,
    .mp-quotes {
      grid-template-columns: minmax(0, 1fr);
      gap: 32px;
    }
    .mp-hero {
      gap: 16px;
    }
    .mp-split--rev > img {
      order: -1;
    }
    .mp-place > div {
      flex-direction: column;
      align-items: start;
      gap: 16px;
    }
  }
}
@media (max-width: 768px) {
  .mp {
    .mp-hero {
      padding: 20px 0 24px;
    }
    .mp-duo {
      grid-template-columns: minmax(0, 1fr);
      gap: 40px;
      h3 {
        font-size: 24px;
      }
    }
    .mp-place {
      img {
        height: 560px;
      }
      > div {
        left: 24px;
        right: 24px;
        bottom: 28px;
      }
    }
    .mp-quotes blockquote {
      font-size: 19px;
    }
  }
}
</style>
