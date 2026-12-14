<script lang="ts" setup>
import { EF_TERMS, efImg, efPath, efTel, efWh } from '~/utils/tkelf'
import { efOffices } from '~/utils/tkelf.data'
import { useEfStock } from '~/composables/useTkelf'
import EfIcon from '~/components/redesign/tkelf/EfIcon.vue'

useSeoMeta({ title: 'Контакты — Торговая Компания «Эльф» | Концепт редизайна' })
const { wh } = useEfStock()

// 17 представительств оригинала; почта у них нарисована картинкой — здесь текстом, её можно скопировать
const offices = efOffices.map((o) => ({
  ...o,
  id: o.city.replace(/\s*\(.*\)/, ''),
  tag: (o.city.match(/\((.*)\)/) ?? [])[1] ?? '',
  phones: o.phone.split(';').map((p) => p.trim()),
  emails: o.email.split(/[;,]/).map((e) => e.trim()),
}))
const hq = offices[0]
const q = ref('')
const list = computed(() => {
  const s = q.value.trim().toLowerCase()
  return offices.slice(1).filter((o) => !s || o.city.toLowerCase().includes(s) || o.addr.toLowerCase().includes(s))
})
const copied = ref('')
const copy = async (e: string) => {
  try {
    await navigator.clipboard.writeText(e.replace(/\s*\(.*\)/, ''))
    copied.value = e
    setTimeout(() => (copied.value = ''), 1800)
  } catch {
    /* без буфера */
  }
}
const mail = (e: string) => e.replace(/\s*\(.*\)/, '')
const telOf = (p: string) => p.replace(/\s*\(многоканальный\).*/, '').split(/\s—|,\s*доб/)[0]
</script>

<template>
  <div class="ef-wrap">
    <nav class="ef-crumbs" aria-label="Навигация">
      <NuxtLink :to="efPath()">Главная</NuxtLink><span>Контакты</span>
    </nav>
    <header class="ef-phead">
      <h1>Контакты</h1>
      <p>Головной офис в Москве и {{ offices.length - 1 }} представительств и складов в регионах. Мы работаем {{ EF_TERMS.hours }}.</p>
    </header>

    <section class="ef-panel ef-hq">
      <div>
        <h2>Москва, головной офис</h2>
        <p class="ef-hq__addr">{{ hq.addr.replace(/\s*\(м\.[^)]*\)/, '') }}</p>
        <p class="ef-hq__metro">{{ EF_TERMS.metro }}</p>
        <a :href="efTel(EF_TERMS.phone)" class="ef-hq__tel">{{ EF_TERMS.phone }}</a>
        <p class="ef-hq__note">многоканальный</p>
        <ul class="ef-hq__list">
          <li><span>Москва и МО</span><em>доб. 105, 223</em><a :href="`mailto:kacheeva@elftl.ru`">kacheeva@elftl.ru</a></li>
          <li><span>Бочарова Ирина, регионы</span><em>доб. 121</em><a href="mailto:bi@elftl.ru">bi@elftl.ru</a></li>
          <li><span>Кулакова Ольга, регионы</span><em>доб. 134</em><a href="mailto:olga80@elftl.ru">olga80@elftl.ru</a></li>
        </ul>
        <p class="ef-hq__terms">{{ EF_TERMS.delivery }}. {{ EF_TERMS.entry }}.</p>
      </div>
      <figure class="ef-hq__map">
        <img :src="efImg('map-moscow.jpg')" alt="Схема проезда к офису на ул. Годовикова" width="748" height="900" loading="lazy" />
        <figcaption>
          <a href="https://yandex.ru/maps/?text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D1%83%D0%BB.%20%D0%93%D0%BE%D0%B4%D0%BE%D0%B2%D0%B8%D0%BA%D0%BE%D0%B2%D0%B0%2C%209%20%D1%81%D1%82%D1%80%2013" target="_blank" rel="noopener" class="ef-link">Открыть в Яндекс Картах</a>
        </figcaption>
      </figure>
    </section>

    <section class="ef-sec">
      <div class="ef-sec__head">
        <div>
          <h2>Представительства</h2>
        </div>
        <label class="ef-tools__q ef-offq">
          <EfIcon name="search" />
          <input v-model="q" type="search" placeholder="Город" aria-label="Найти представительство по городу" />
        </label>
      </div>
      <div class="ef-offices">
        <article v-for="o in list" :id="o.id" :key="o.city" class="ef-office" :class="{ on: o.city === efWh(wh).n }">
          <h3>{{ o.id }}</h3>
          <span v-if="o.tag" class="ef-office__tag">{{ o.tag }}</span>
          <span v-else-if="o.city === efWh(wh).n" class="ef-office__tag">Ваш склад</span>
          <p>{{ o.addr }}</p>
          <a v-for="p in o.phones" :key="p" :href="efTel(telOf(p))">{{ p }}</a>
          <span v-for="e in o.emails" :key="e" class="ef-office__mail">
            <a :href="`mailto:${mail(e)}`">{{ mail(e) }}</a>
            <button type="button" :aria-label="`Скопировать ${mail(e)}`" @click="copy(e)"><EfIcon :name="copied === e ? 'check' : 'copy'" /></button>
          </span>
        </article>
      </div>
      <p v-if="!list.length" class="ef-empty">В этом городе представительства нет. Звоните в головной офис: {{ EF_TERMS.phone }}.</p>
    </section>
  </div>
</template>

<style lang="scss">
.ef {
  .ef-hq {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 380px;
    gap: 56px;
    align-items: start;
    h2 {
      font-size: 32px;
    }
    &__addr {
      margin-top: 14px;
      font-size: 17px;
    }
    &__metro,
    &__note {
      color: var(--ef-muted);
      font-size: 15px;
    }
    &__tel {
      display: inline-block;
      margin-top: 24px;
      font-family: var(--ef-head);
      font-size: 34px;
      color: var(--ef-blue);
      text-decoration: none;
    }
    ul.ef-hq__list {
      margin: 24px 0 0;
      padding: 0;
      list-style: none;
      li {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 110px minmax(0, 1fr);
        gap: 12px;
        padding: 10px 0;
        border-top: 1px solid var(--ef-line-2);
        font-size: 15px;
      }
      em {
        font-style: normal;
        color: var(--ef-muted);
      }
      a {
        text-decoration: none;
        &:hover {
          color: var(--ef-blue);
        }
      }
    }
    &__terms {
      margin-top: 24px;
      color: var(--ef-muted);
      font-size: 15px;
    }
    &__map {
      margin: 0;
      img {
        width: 100%;
        height: auto;
        border-radius: 20px;
        background: #fff;
      }
      figcaption {
        margin-top: 10px;
        font-size: 14px;
      }
    }
  }
  .ef-offq {
    flex: 0 1 300px;
  }
  .ef-office__mail {
    display: flex;
    align-items: center;
    gap: 4px;
    button {
      display: grid;
      place-items: center;
      width: 30px;
      height: 30px;
      border: 0;
      border-radius: 8px;
      background: transparent;
      color: var(--ef-muted);
      cursor: pointer;
      &:hover {
        background: var(--ef-pale);
        color: var(--ef-blue);
      }
      .ef-icon {
        width: 16px;
        height: 16px;
      }
    }
  }
  @media (max-width: 1199px) {
    .ef-hq {
      grid-template-columns: minmax(0, 1fr) 300px;
      gap: 40px;
    }
  }
  @media (max-width: 989px) {
    .ef-hq {
      grid-template-columns: minmax(0, 1fr);
      &__map {
        max-width: 420px;
      }
    }
  }
  @media (max-width: 768px) {
    .ef-hq h2 {
      font-size: 26px;
    }
    .ef-hq__tel {
      font-size: 28px;
    }
    .ef-hq ul.ef-hq__list li {
      grid-template-columns: minmax(0, 1fr) auto;
      a {
        grid-column: 1 / -1;
      }
    }
    .ef-offq {
      flex: 1 1 auto;
      width: 100%;
    }
  }
}
</style>
