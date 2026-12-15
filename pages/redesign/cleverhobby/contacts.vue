<script lang="ts" setup>
import { chAsset, chContacts, chPath, chTel } from '~/utils/cleverhobby'
import { useChUi } from '~/composables/useCleverhobby'

useSeoMeta({ title: 'Контакты — Клевер | Концепт редизайна' })
const ui = useChUi()

// Как пройти — текст оригинала
const routes = [
  {
    m: 'Краснопресненская',
    d: 'Выход в город один. Налево к территории строительства «ЖК Бест Хаус», обогните огороженную площадку слева и идите вверх по улице Заморёнова. Перейдите по пешеходному переходу к Прокудинскому переулку, к серому кирпичному пятиэтажному жилому дому, который стоит торцом к улице Заморёнова (д. 25/5, стр. 1). Вход со двора в цокольный этаж с вывеской «Продукты», правая дверь.',
  },
  {
    m: 'Улица 1905 года',
    d: 'Последний вагон из центра, выход на улицу Красная Пресня. Перейдите улицу к «Вкусно и точка», обойдите его слева, перейдите улицу Заморёнова и идите налево, вниз по улице, до дома 25/5 — после большой поликлиники. Серый пятиэтажный жилой дом стоит торцом к улице. Вход в цокольный этаж с вывеской «Продукты», правая дверь.',
  },
]
const tab = ref(0)
</script>

<template>
  <div class="ch-wrap ch-page ch-contacts">
    <nav class="ch-crumbs" aria-label="Навигация">
      <NuxtLink :to="chPath()">Главная</NuxtLink>
      <span>Контакты</span>
    </nav>
    <h1>Контакты</h1>

    <div class="ch-contacts__grid">
      <div class="ch-contacts__main">
        <a :href="chTel(chContacts.phone)" class="ch-contacts__tel">{{ chContacts.phone }}</a>
        <p class="ch-contacts__sub">телефон/факс</p>
        <a :href="`mailto:${chContacts.email}`" class="ch-contacts__mail">{{ chContacts.email }}</a>
        <dl class="ch-req">
          <div>
            <dt>Фактический адрес</dt>
            <dd>{{ chContacts.address }}</dd>
          </div>
          <div>
            <dt>Юридический адрес</dt>
            <dd>{{ chContacts.legalAddress }}; для корреспонденции индекс 123376</dd>
          </div>
          <div>
            <dt>Юридическое название</dt>
            <dd>Общество с ограниченной ответственностью «Клевер»</dd>
          </div>
          <div>
            <dt>Мы в соцсетях</dt>
            <dd class="ch-contacts__soc">
              <a :href="chContacts.telegram" target="_blank" rel="noopener" class="ch-link">Telegram</a>
              <a :href="chContacts.vk" target="_blank" rel="noopener" class="ch-link">ВКонтакте</a>
            </dd>
          </div>
        </dl>
      </div>

      <div class="ch-contacts__way">
        <h2>Как пройти</h2>
        <div class="ch-contacts__tabs" role="tablist">
          <button v-for="(r, i) in routes" :key="r.m" type="button" role="tab" :aria-selected="tab === i" class="ch-pill" :class="{ 'is-on': tab === i }" @click="tab = i">
            м. {{ r.m }}
          </button>
        </div>
        <p class="ch-contacts__route">{{ routes[tab].d }}</p>
        <button type="button" class="ch-contacts__scheme" aria-label="Увеличить схему проезда" @click="ui.zoom.value = chAsset('img/scheme.jpg')">
          <img :src="chAsset('img/scheme.jpg')" alt="Схема проезда к ул. Заморёнова, 25/5" loading="lazy" />
        </button>
        <a
          href="https://yandex.ru/maps/?text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D1%83%D0%BB.%20%D0%97%D0%B0%D0%BC%D0%BE%D1%80%D1%91%D0%BD%D0%BE%D0%B2%D0%B0%2C%2025%2F5"
          target="_blank"
          rel="noopener"
          class="ch-link"
          >Открыть в Яндекс Картах</a
        >
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.ch .ch-contacts {
  &__grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 64px;
    margin-top: 40px;
    align-items: start;
  }
  &__tel {
    font-size: 40px;
    font-weight: 600;
    line-height: 1.1;
    &:hover {
      color: var(--ch-berry);
    }
  }
  &__sub {
    color: var(--ch-muted);
    margin-top: 4px;
  }
  &__mail {
    display: inline-block;
    margin: 16px 0 36px;
    font-size: 22px;
    font-weight: 600;
    color: var(--ch-berry);
  }
  &__soc {
    display: flex;
    gap: 20px;
  }
  &__way {
    padding: 40px;
    border-radius: var(--ch-panel);
    background: var(--ch-pale);
    h2 {
      font-size: 28px;
    }
    > .ch-link {
      display: inline-block;
      margin-top: 16px;
    }
  }
  &__tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 20px 0 16px;
  }
  &__route {
    min-height: 8.5em;
  }
  &__scheme {
    display: block;
    width: 100%;
    margin-top: 20px;
    padding: 0;
    border: 0;
    border-radius: var(--ch-r);
    overflow: hidden;
    background: #fff;
    cursor: zoom-in;
    img {
      width: 100%;
      height: auto;
    }
  }
}
@media (max-width: 989px) {
  .ch .ch-contacts__grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
  }
}
@media (max-width: 768px) {
  .ch .ch-contacts {
    &__tel {
      font-size: 30px;
    }
    &__mail {
      font-size: 19px;
    }
    &__way {
      padding: 28px 20px;
      border-radius: 24px;
    }
  }
}
</style>
