<script lang="ts" setup>
import { EF_TERMS, efColsWord, efImg, efPath, efSections, efTel, efWhIn } from '~/utils/tkelf'
import { efKpb, efNews, efOffices } from '~/utils/tkelf.data'
import { useEfStock } from '~/composables/useTkelf'
import EfHook from '~/components/redesign/tkelf/EfHook.vue'

useSeoMeta({ title: 'Торговая Компания «Эльф» — постельные принадлежности оптом | Концепт редизайна' })
const { wh } = useEfStock()

// Плитки разделов: у постельного белья — фото дизайна, у остальных — текст с коллекциями (одна серия фото на экране)
const colNames: Record<string, string> = {
  odeyala: 'Бамбук, Botany, овечья и верблюжья шерсть, эвкалипт, мериноса, Silver',
  podushki: 'Лебяжий пух, Классика, Эвкалипт, Naturel, Carbon-Relax, декоративные',
  matrasy: 'Матрасы ППУ и наматрасники глосс-сатин',
  pledy: 'Cotton Star, Eva Lotta, Velluto, Luxury, Charlotte, покрывала Жардин и Вельможа',
  polotenca: 'Жаккардовые, гладкокрашеные, пестротканые, кухонные, подарочные наборы, простыни',
}
const news = efNews.slice(0, 3)

// Семь причин со страницы оригинала, первым предложением — их словами
const adv = [
  { n: 'Качество', t: 'Собственные фабрики производят продукцию по утверждённым ГОСТам под контролем ОТК, ткани и материалы — от ведущих мировых производителей.' },
  { n: 'Актуальность', t: 'Сотрудничество с дизайн-бюро Азии и Европы и высокий темп обновления коллекций.' },
  { n: 'Доступность', t: '16 представительств в крупных городах России и более 3000 объектов розничной торговли.' },
  { n: 'Сервис', t: 'Доставка до магазина, замена повреждённой упаковки, обмен дизайнов и коллекций, рекламные материалы.' },
  { n: 'Ассортимент', t: 'Более 300 наименований: магазин можно комплексно снабдить всем текстилем для дома.' },
  { n: 'Цена', t: 'Собственный транспорт и отсутствие посредников — от прямого импорта до доставки в каждый магазин.' },
]
const cities = efOffices.map((o) => o.city.replace(/\s*\(.*\)/, '')).filter((c, i, a) => a.indexOf(c) === i)
</script>

<template>
  <div>
    <div class="ef-wrap ef-home__hook">
      <EfHook />
    </div>

    <section class="ef-wrap ef-sec">
      <div class="ef-sec__head">
        <div>
          <h2>Каталог</h2>
          <p>Шесть разделов, как на сайте: постельное бельё по коллекциям и дизайнам, одеяла и подушки по наполнителям.</p>
        </div>
        <NuxtLink :to="efPath('/catalog')" class="ef-btn ef-btn--line">Весь каталог</NuxtLink>
      </div>
      <div class="ef-secs">
        <NuxtLink :to="efPath('/catalog/postel')" class="ef-stile ef-stile--photo">
          <img :src="efImg(efKpb[3].designs[1].img)" alt="Постельное бельё «Эльф»" width="800" height="500" loading="lazy" />
          <span class="ef-stile__txt">
            <h3>{{ efSections[0].n }}</h3>
            <p>{{ efKpb.map((c) => c.n).join(', ') }} и ещё 3 коллекции</p>
            <em>{{ efSections[0].label }}</em>
          </span>
        </NuxtLink>
        <NuxtLink v-for="s in efSections.slice(1)" :key="s.slug" :to="efPath(`/catalog/${s.slug}`)" class="ef-stile">
          <h3>{{ s.n }}</h3>
          <p>{{ colNames[s.slug] }}</p>
          <em>{{ s.label }}</em>
        </NuxtLink>
      </div>
    </section>

    <section class="ef-wrap ef-sec">
      <div class="ef-sec__head">
        <div>
          <h2>Новинки и новости</h2>
        </div>
        <NuxtLink :to="efPath('/news')" class="ef-btn ef-btn--line">Все новости</NuxtLink>
      </div>
      <div class="ef-ncards">
        <NuxtLink v-for="n in news" :key="n.id" :to="efPath(`/news#${n.id}`)" class="ef-ncard">
          <img :src="efImg(n.imgs[0])" :alt="n.title" width="800" height="600" loading="lazy" />
          <time :datetime="n.ym">{{ n.date }}<span v-if="n.isNew" class="ef-new">Новинка</span></time>
          <h3>{{ n.title }}</h3>
        </NuxtLink>
      </div>
    </section>

    <section class="ef-wrap ef-sec">
      <div class="ef-panel ef-home__about">
        <div class="ef-sec__head">
          <div>
            <h2>Почему «Эльф» берут магазины</h2>
            <p>Торговая марка известна в России более 25 лет — от Калининграда до Приморского края.</p>
          </div>
          <NuxtLink :to="efPath('/about')" class="ef-btn ef-btn--line">О компании</NuxtLink>
        </div>
        <ul class="ef-facts">
          <li><b>25+ лет</b><span>на рынке постельных принадлежностей</span></li>
          <li><b>16</b><span>представительств в крупных городах</span></li>
          <li><b>3000+</b><span>магазинов-партнёров по всей России</span></li>
          <li><b>300+</b><span>наименований продукции</span></li>
        </ul>
        <div class="ef-adv">
          <div v-for="a in adv" :key="a.n">
            <h3>{{ a.n }}</h3>
            <p>{{ a.t }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="ef-wrap ef-sec ef-home__offices">
      <div>
        <h2>Представительства</h2>
        <p>Склады и офисы продаж в {{ cities.length }} городах. Остатки на сайте показаны по выбранному складу, сейчас {{ efWhIn(wh) }}.</p>
        <p class="ef-home__terms">{{ EF_TERMS.delivery }}. {{ EF_TERMS.entry }}.</p>
        <div class="ef-home__btns">
          <NuxtLink :to="efPath('/contacts')" class="ef-btn ef-btn--main">Адреса и телефоны</NuxtLink>
          <a :href="efTel(EF_TERMS.phone)" class="ef-btn ef-btn--line">{{ EF_TERMS.phone }}</a>
        </div>
      </div>
      <ul class="ef-home__cities">
        <li v-for="c in cities" :key="c">
          <NuxtLink :to="{ path: efPath('/contacts'), hash: `#${c}` }">{{ c }}</NuxtLink>
        </li>
      </ul>
    </section>
  </div>
</template>

<style lang="scss">
.ef {
  .ef-home__hook {
    padding-top: 24px;
  }
  .ef-home__offices {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
    gap: 64px;
    align-items: start;
    h2 {
      font-size: 36px;
    }
    p {
      margin-top: 14px;
      color: var(--ef-muted);
      max-width: 520px;
    }
  }
  .ef-home__terms {
    color: var(--ef-ink) !important;
  }
  .ef-home__btns {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 28px;
  }
  ul.ef-home__cities {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0 24px;
    margin: 0;
    padding: 0;
    list-style: none;
    li {
      border-bottom: 1px solid var(--ef-line);
    }
    a {
      display: block;
      padding: 12px 0;
      font-size: 17px;
      text-decoration: none;
      &:hover {
        color: var(--ef-blue);
      }
    }
  }
  @media (max-width: 989px) {
    .ef-home__offices {
      grid-template-columns: minmax(0, 1fr);
      gap: 32px;
    }
  }
  @media (max-width: 768px) {
    .ef-home__offices h2 {
      font-size: 30px;
    }
    .ef-home__btns .ef-btn {
      flex: 1 1 100%;
    }
  }
  @media (max-width: 576px) {
    .ef-home__hook {
      padding-top: 16px;
      padding-left: 12px;
      padding-right: 12px;
    }
    ul.ef-home__cities {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
}
</style>
