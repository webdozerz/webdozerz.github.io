<script lang="ts" setup>
import { chAsset, chBannerList, chContacts, chImg, chNews, chPath, chProducts, chSeasons, chSections, chShops, chTotals, chFilter } from '~/utils/cleverhobby'
import ChHook from '~/components/redesign/cleverhobby/ChHook.vue'
import ChCard from '~/components/redesign/cleverhobby/ChCard.vue'
import ChIcon from '~/components/redesign/cleverhobby/ChIcon.vue'

const fresh = chProducts.filter((p) => p.lab.includes('new'))
const shelf = ref<HTMLElement | null>(null)
const scrollShelf = (el: HTMLElement | null, dir: number) => el?.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
const banners = ref<HTMLElement | null>(null)
const seasons = chSeasons.map((s) => ({ ...s, cover: chFilter({ season: s.v })[0] }))
const cover = (img: string) => chImg(img)
</script>

<template>
  <div>
    <ChHook />

    <!-- Наборы по техникам: 17 разделов с цветными клеверами оригинала -->
    <section class="ch-wrap ch-sec">
      <div class="ch-head2">
        <div>
          <h2>Наборы по техникам</h2>
          <p>{{ chTotals.products }} наборов в {{ chTotals.sections }} техниках: от первого оригами для трёхлеток до бисерных деревьев для взрослых.</p>
        </div>
        <NuxtLink :to="chPath('/catalog')" class="ch-btn ch-btn--line">Весь каталог</NuxtLink>
      </div>
      <div class="ch-techs">
        <NuxtLink v-for="s in chSections" :key="s.slug" :to="chPath(`/catalog/${s.slug}`)" class="ch-tech">
          <span class="ch-tech__ph"><img :src="cover(s.img)" :alt="s.n" loading="lazy" width="200" height="260" /></span>
          <span class="ch-tech__n"><i class="ch-clover" :style="{ color: s.color }" />{{ s.n }}</span>
          <small>{{ s.count }}</small>
        </NuxtLink>
      </div>
    </section>

    <!-- Баннеры серий с главной оригинала -->
    <section class="ch-wrap ch-sec">
      <div class="ch-head2">
        <h2>Новые серии</h2>
        <div class="ch-shelf__nav">
          <button type="button" class="ch-bar__icon" aria-label="Назад" @click="scrollShelf(banners, -1)"><ChIcon name="left" /></button>
          <button type="button" class="ch-bar__icon" aria-label="Вперёд" @click="scrollShelf(banners, 1)"><ChIcon name="right" /></button>
        </div>
      </div>
      <div ref="banners" class="ch-banners">
        <NuxtLink v-for="b in chBannerList" :key="b.img" :to="chPath(`/catalog/${b.sec}`)" class="ch-banner">
          <img :src="b.img" :alt="b.alt" loading="lazy" width="787" height="230" />
        </NuxtLink>
      </div>
    </section>

    <section class="ch-wrap ch-sec">
      <div class="ch-head2">
        <div>
          <h2>Новинки</h2>
          <p>Выпускаем новые наборы весь год. На сайте сейчас {{ chTotals.filters['Новинки'] }} новинок.</p>
        </div>
        <div class="ch-shelf__nav">
          <button type="button" class="ch-bar__icon" aria-label="Назад" @click="scrollShelf(shelf, -1)"><ChIcon name="left" /></button>
          <button type="button" class="ch-bar__icon" aria-label="Вперёд" @click="scrollShelf(shelf, 1)"><ChIcon name="right" /></button>
        </div>
      </div>
      <div class="ch-shelf">
        <div ref="shelf" class="ch-shelf__track">
          <ChCard v-for="p in fresh" :key="p.id" :p="p" sec />
        </div>
      </div>
      <NuxtLink :to="chPath('/catalog?lab=new')" class="ch-link ch-more">Все новинки</NuxtLink>
    </section>

    <!-- Сезонные подборки оригинала -->
    <section class="ch-wrap ch-sec">
      <div class="ch-head2">
        <h2>Подборки к праздникам</h2>
      </div>
      <div class="ch-seasons">
        <NuxtLink v-for="s in seasons" :key="s.v" :to="chPath(`/catalog?season=${s.v}`)" class="ch-season">
          <span class="ch-season__ph"><img v-if="s.cover" :src="chImg(s.cover.img)" alt="" loading="lazy" width="200" height="260" /></span>
          <span>
            <b>{{ s.n }}</b>
            <small>{{ s.note }}</small>
          </span>
        </NuxtLink>
      </div>
    </section>

    <!-- Оптовикам: единственная сплошная секция страницы -->
    <section class="ch-wrap ch-sec">
      <div class="ch-opt">
        <div>
          <h2>Наборы для творчества оптом</h2>
          <p>
            Собственное производство в Москве: заказ комплектуем полностью и быстро отгружаем. Бесплатно довезём в пределах МКАД до вашего склада или
            транспортной компании при заказе от 20 000 ₽, отправляем в большинство регионов.
          </p>
        </div>
        <div class="ch-opt__go">
          <NuxtLink :to="chPath('/opt#letter')" class="ch-btn ch-btn--white">Запросить прайс-лист</NuxtLink>
          <a :href="`mailto:${chContacts.email}`" class="ch-opt__mail">{{ chContacts.email }}</a>
        </div>
      </div>
    </section>

    <section class="ch-wrap ch-sec">
      <div class="ch-head2">
        <div>
          <h2>Где купить</h2>
          <p>В розницу наборы Клевера продают маркетплейсы и книжные магазины, оптом — наши партнёры по всей стране.</p>
        </div>
        <NuxtLink :to="chPath('/where')" class="ch-btn ch-btn--line">Все магазины и партнёры</NuxtLink>
      </div>
      <div class="ch-shops">
        <a v-for="s in chShops.retail" :key="s.n" :href="s.url" target="_blank" rel="noopener" class="ch-shop" :title="s.n"><img v-if="s.logo" :src="chAsset(`img/shops/${s.logo}`)" :alt="s.n" loading="lazy" /><template v-else>{{ s.n }}</template></a>
      </div>
    </section>

    <section class="ch-wrap ch-sec ch-about2">
      <div class="ch-about2__text">
        <h2>О Клевере</h2>
        <p>
          Компания основана в 2003 году, чтобы делать наборы, в которых соединены методика, качество и художественность. Наборы придумывают люди с
          художественно-педагогическим образованием, а сложность техники подбирают по возрасту ребёнка.
        </p>
        <p>
          Клевер первым в России стал класть в наборы объёмный скотч вместо клея и получил на это патент. Наборы «Волшебный лес» (2017) и
          «Антистресс-декор стикеры» (2019) получили премию «Золотой медвежонок».
        </p>
        <NuxtLink :to="chPath('/about')" class="ch-link">Подробнее о компании</NuxtLink>
      </div>
      <div class="ch-news">
        <h3>Новости</h3>
        <a v-for="n in chNews.slice(0, 4)" :key="n.url" :href="n.url" target="_blank" rel="noopener" class="ch-news__item">
          <small>{{ n.date }}</small>
          <span>{{ n.text }}</span>
        </a>
        <NuxtLink :to="chPath('/news')" class="ch-link">Все новости</NuxtLink>
      </div>
    </section>
  </div>
</template>

<style lang="scss">
.ch {
  .ch-techs {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 32px 20px;
  }
  .ch-tech {
    display: grid;
    gap: 10px;
    align-content: start;
    &__ph {
      position: relative;
      aspect-ratio: 1;
      border-radius: var(--ch-r);
      background: var(--ch-pale);
      overflow: hidden;
      img {
        position: absolute;
        inset: 12%;
        width: 76%;
        height: 76%;
        object-fit: contain;
        mix-blend-mode: multiply;
        transition: transform 0.25s;
      }
    }
    &:hover &__ph img {
      transform: scale(1.05);
    }
    &__n {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      font-weight: 600;
      line-height: 1.3;
      .ch-clover {
        margin-top: 3px;
      }
    }
    &:hover &__n {
      color: var(--ch-berry);
    }
    small {
      margin-top: -6px;
      padding-left: 22px;
      color: var(--ch-muted);
      font-size: 13px;
    }
  }
  .ch-banners {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: calc((100% - 24px) / 2);
    gap: 24px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
  }
  .ch-banner {
    scroll-snap-align: start;
    border-radius: var(--ch-r);
    overflow: hidden;
    img {
      width: 100%;
      height: auto;
      aspect-ratio: 787 / 230;
      object-fit: cover;
      transition: transform 0.25s;
    }
    &:hover img {
      transform: scale(1.02);
    }
  }
  .ch-more {
    display: inline-block;
    margin-top: 28px;
  }
  .ch-seasons {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 24px;
  }
  .ch-season {
    display: grid;
    grid-template-columns: 88px minmax(0, 1fr);
    align-items: center;
    gap: 18px;
    padding: 16px;
    border-radius: var(--ch-r);
    border: 1px solid var(--ch-line);
    transition: border-color 0.15s;
    &__ph {
      position: relative;
      aspect-ratio: 3 / 4;
      border-radius: var(--ch-s);
      background: var(--ch-pale);
      img {
        position: absolute;
        inset: 8%;
        width: 84%;
        height: 84%;
        object-fit: contain;
        mix-blend-mode: multiply;
      }
    }
    b {
      display: block;
      line-height: 1.3;
    }
    small {
      display: block;
      margin-top: 4px;
      font-size: 13px;
      color: var(--ch-muted);
      line-height: 1.4;
    }
    &:hover {
      border-color: var(--ch-berry);
      b {
        color: var(--ch-berry);
      }
    }
  }
  .ch-opt {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 48px;
    align-items: center;
    padding: 56px;
    border-radius: var(--ch-panel);
    background: var(--ch-berry);
    color: #fff;
    h2 {
      color: #fff;
      font-size: 36px;
    }
    p {
      margin-top: 14px;
      max-width: 680px;
      font-size: 17px;
      color: rgba(255, 255, 255, 0.88);
    }
    &__go {
      display: grid;
      justify-items: center;
      gap: 14px;
    }
    &__mail {
      color: #fff;
      text-decoration: underline;
      text-underline-offset: 3px;
      font-size: 15px;
    }
  }
  .ch-about2 {
    display: grid;
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    gap: 64px;
    &__text {
      h2 {
        font-size: 36px;
        margin-bottom: 20px;
      }
      p {
        color: var(--ch-muted);
        font-size: 17px;
        max-width: 640px;
        & + p {
          margin-top: 14px;
        }
      }
      .ch-link {
        display: inline-block;
        margin-top: 22px;
      }
    }
  }
  .ch-news {
    display: grid;
    align-content: start;
    gap: 4px;
    h3 {
      font-size: 22px;
      margin-bottom: 10px;
    }
    &__item {
      display: grid;
      gap: 2px;
      padding: 14px 0;
      border-bottom: 1px solid var(--ch-line);
      small {
        color: var(--ch-muted);
        font-size: 13px;
      }
      &:hover span {
        color: var(--ch-berry);
      }
    }
    .ch-link {
      margin-top: 16px;
    }
  }

  @media (max-width: 1199px) {
    .ch-seasons {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .ch-opt {
      grid-template-columns: minmax(0, 1fr);
      gap: 28px;
      &__go {
        justify-items: start;
      }
    }
  }
  @media (max-width: 989px) {
    .ch-about2 {
      grid-template-columns: minmax(0, 1fr);
      gap: 48px;
    }
  }
  @media (max-width: 768px) {
    .ch-techs {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 22px 12px;
    }
    .ch-tech__n {
      font-size: 14px;
      gap: 6px;
      .ch-clover {
        width: 12px;
        height: 12px;
      }
    }
    .ch-tech small {
      padding-left: 18px;
    }
    .ch-banners {
      grid-auto-columns: 88%;
      gap: 12px;
    }
    .ch-banner {
      border-radius: var(--ch-s);
    }
    .ch-seasons {
      grid-template-columns: minmax(0, 1fr);
      gap: 12px;
    }
    .ch-season {
      grid-template-columns: 64px minmax(0, 1fr);
      padding: 12px;
    }
    .ch-opt {
      padding: 32px 22px;
      border-radius: 24px;
      h2 {
        font-size: 28px;
      }
      p {
        font-size: 16px;
      }
      &__go {
        justify-items: stretch;
        text-align: center;
      }
    }
    .ch-about2__text h2 {
      font-size: 28px;
    }
  }
  @media (max-width: 375px) {
    .ch-techs {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
}
</style>
