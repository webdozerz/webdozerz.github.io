<script lang="ts" setup>
import PzVase from '~/components/redesign/svoyapaseka/PzVase.vue'
import PzCard from '~/components/redesign/svoyapaseka/PzCard.vue'
import PzPostCard from '~/components/redesign/svoyapaseka/PzPostCard.vue'

const by = (ids: string[]) => ids.map((i) => pzProduct(i)!).filter(Boolean)
const hits = by(['matochnoe-molochko', 'donnikovyi-med', 'med-raznotrave-lugovoe', 'grechishnyi-med'])
const fresh = by(['medovyi-nabor-s-lozhkoi', 'podarochnaya-banochka-meda', 'podarochnyi-nabor-s-mylom', 'bolshoi-nabor-meda-v-podarok'])
const best = by(['propolis', 'pyltsa-tsvetoyanaya', 'perga-1', 'med-v-sotakh'])
const quotes = [pzReviews[3], pzReviews[0], pzReviews[6]]
const posts = [pzPosts[0], pzPosts[2], pzPosts[4]]
const { seen } = usePz()
const looked = computed(() => by(seen.value).slice(0, 4))
</script>

<template>
  <div class="pz-home">
    <PzVase />

    <section class="pz-wrap pz-sec">
      <div class="pz-sec__head"><h2 class="pz-h2">Все товары</h2><NuxtLink :to="pzPath('/catalog')" class="pz-link">Весь каталог, {{ PZ_TOTAL }}</NuxtLink></div>
      <div class="pz-home__secs">
        <NuxtLink v-for="c in pzSections" :key="c.id" :to="pzPath(`/catalog/${c.id}`)">
          <i :class="{ 'is-cut': pzCut(c.pic) }"><img :src="`${PZ_IMG}p/${c.pic}.webp`" alt="" width="720" height="720" loading="lazy" /></i>{{ c.n }}
        </NuxtLink>
      </div>
    </section>

    <section class="pz-wrap pz-sec">
      <div class="pz-sec__head"><h2 class="pz-h2">Хиты продаж</h2><NuxtLink :to="{ path: pzPath('/catalog'), query: { mark: 'hit' } }" class="pz-link">Все хиты</NuxtLink></div>
      <div class="pz-grid"><PzCard v-for="p in hits" :key="p.id" :p="p" /></div>
    </section>

    <section class="pz-wrap pz-sec">
      <div class="pz-home__farm">
        <img :src="`${PZ_IMG}a/med-na-paseke.webp`" alt="Пчеловод с рамкой на пасеке Букиных" width="1024" height="768" loading="lazy" />
        <div>
          <h2 class="pz-h2">Пасека у Хопёрского заповедника</h2>
          <p>Вокруг степи, леса и озёра, ни одного большого города в радиусе 300 километров. Маточное молочко собираем на своём участке, а ульи вывозим на кочёвки, поэтому и сорта разные.</p>
          <p>Фасуем вручную, без подогрева. Летом, с июня по август, приезжайте посмотреть.</p>
          <NuxtLink :to="pzPath('/about')" class="pz-btn pz-btn--main">Наша пасека</NuxtLink>
        </div>
      </div>
    </section>

    <section class="pz-wrap pz-sec">
      <div class="pz-sec__head"><h2 class="pz-h2">Новинки</h2><NuxtLink :to="pzPath('/catalog/podarki')" class="pz-link">Подарочные наборы</NuxtLink></div>
      <div class="pz-grid"><PzCard v-for="p in fresh" :key="p.id" :p="p" /></div>
    </section>

    <section class="pz-wrap pz-sec">
      <div class="pz-sec__head"><h2 class="pz-h2">Рекомендуемые</h2></div>
      <div class="pz-grid"><PzCard v-for="p in best" :key="p.id" :p="p" /></div>
    </section>

    <section class="pz-wrap pz-sec">
      <div class="pz-home__ship">
        <h2 class="pz-h2">Закажите сегодня, по Москве привезём завтра</h2>
        <dl>
          <div><dt>от 3 000 ₽</dt><dd>бесплатно</dd></div>
          <div><dt>от 1 001 до 2 999 ₽</dt><dd>250 ₽</dd></div>
          <div><dt>до 1 000 ₽</dt><dd>300 ₽</dd></div>
        </dl>
        <p>По России отправляем Почтой и транспортными компаниями. Самовывоз в 15 минутах пешком от «Каширской». <NuxtLink :to="pzPath('/delivery')">Подробнее о доставке</NuxtLink></p>
      </div>
    </section>

    <section class="pz-wrap pz-sec">
      <div class="pz-sec__head"><h2 class="pz-h2">4,9 из 5 по 310 отзывам</h2><NuxtLink :to="pzPath('/reviews')" class="pz-link">Все отзывы</NuxtLink></div>
      <div class="pz-home__quotes">
        <blockquote v-for="r in quotes" :key="r.text"><p>{{ r.text }}</p><footer>{{ r.name }}, {{ r.date }}</footer></blockquote>
      </div>
    </section>

    <section class="pz-wrap pz-sec">
      <div class="pz-sec__head"><h2 class="pz-h2">Блог</h2><NuxtLink :to="pzPath('/blog')" class="pz-link">Все статьи</NuxtLink></div>
      <div class="pz-posts"><PzPostCard v-for="p in posts" :key="p.id" :p="p" /></div>
    </section>

    <ClientOnly>
      <section v-if="looked.length" class="pz-wrap pz-sec">
        <div class="pz-sec__head"><h2 class="pz-h2">Вы уже смотрели</h2></div>
        <div class="pz-grid"><PzCard v-for="p in looked" :key="p.id" :p="p" /></div>
      </section>
    </ClientOnly>
  </div>
</template>

<style lang="scss">
.pz .pz-home__secs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 28px 24px;
  a {
    display: grid;
    grid-template-columns: 104px minmax(0, 1fr);
    gap: 18px;
    align-items: center;
    font-size: 20px;
    line-height: 1.2;
    text-decoration: none;
    &:hover {
      color: var(--pz-main);
    }
  }
  i {
    padding: 8px;
    border-radius: var(--pz-r);
    background: var(--pz-pale);
    overflow: hidden;
  }
  i.is-cut {
    padding: 0;
  }
  img {
    width: 100%;
    aspect-ratio: 1;
    object-fit: contain;
    mix-blend-mode: multiply;
  }
}
.pz .pz-home__farm {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 72px;
  align-items: center;
  img {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border-radius: var(--pz-panel);
  }
  p {
    max-width: 46ch;
    margin-top: 20px;
    font-size: 19px;
  }
  .pz-btn {
    margin-top: 32px;
  }
}
.pz .pz-home__ship {
  padding: 64px;
  border-radius: var(--pz-panel);
  background: var(--pz-main);
  color: #fff;
  h2 {
    max-width: 20ch;
    color: #fff;
  }
  dl {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
    margin-top: 48px;
  }
  dd {
    margin-top: 4px;
    font-size: clamp(30px, 3.1vw, 46px);
    line-height: 1.1;
    letter-spacing: -0.02em;
  }
  > p {
    max-width: 66ch;
    margin-top: 40px;
  }
  a {
    text-underline-offset: 4px;
  }
}
.pz .pz-home__quotes {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 48px;
  blockquote {
    display: flex;
    flex-direction: column;
  }
  p {
    font-size: 20px;
  }
  footer {
    margin-top: 18px;
    color: var(--pz-muted);
  }
}
@media (max-width: 1199px) {
  .pz .pz-home__secs {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .pz .pz-home__farm {
    gap: 40px;
  }
}
@media (max-width: 768px) {
  .pz .pz-home__secs {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 26px 14px;
    a {
      grid-template-columns: minmax(0, 1fr);
      gap: 8px;
      align-content: start;
      font-size: 18px;
    }
  }
  .pz .pz-home__farm,
  .pz .pz-home__quotes {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
  .pz .pz-home__ship {
    padding: 36px 26px;
    dl {
      grid-template-columns: minmax(0, 1fr);
      gap: 18px;
      margin-top: 28px;
    }
    > p {
      margin-top: 28px;
    }
  }
}
</style>
