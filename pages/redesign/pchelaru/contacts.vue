<script lang="ts" setup>
import { klContacts, klImg } from '~/utils/pchelaru'
import KlForm from '~/components/redesign/pchelaru/KlForm.vue'

useSeoMeta({ title: 'Адрес и схема проезда | Пасека Калёнова, концепт редизайна' })
</script>

<template>
  <div class="kl-wrap kl-page">
    <div class="kl-page__head">
      <h1 class="kl-h1">Адрес и схема проезда</h1>
      <p class="kl-lead">В часе-двух езды для жителей Москвы, Московской и Владимирской областей. В Яндекс Картах ищите «Пасека Каленова» или «Пасека в Гаврилово».</p>
    </div>
    <div class="kl-split kl-con">
      <div class="kl-text">
        <p class="kl-con__addr">{{ klContacts.index }}, {{ klContacts.address }}</p>
        <p class="kl-con__tel">
          <a :href="klContacts.tel">{{ klContacts.phone }}</a><small>звонки, MAX и Telegram</small>
          <a :href="klContacts.tel2">{{ klContacts.phone2 }}</a><small>звонки, WhatsApp и Telegram</small>
        </p>
        <p><a :href="`mailto:${klContacts.mail}`" class="kl-link">{{ klContacts.mail }}</a></p>
        <div class="kl-btns">
          <a :href="klContacts.tg" target="_blank" rel="noopener" class="kl-btn kl-btn--main">Написать в Telegram</a>
          <a :href="klContacts.wa" target="_blank" rel="noopener" class="kl-btn kl-btn--soft">WhatsApp</a>
        </div>
      </div>
      <img :src="klImg('row.jpg')" alt="Ряды ульев на пасеке в Гаврилово" width="1700" height="825" class="kl-photo" />
    </div>
    <div class="kl-map kl-con__map">
      <a href="https://yandex.ru/maps/?text=Пасека%20Каленова%20Гаврилово" target="_blank" rel="noopener">Открыть пасеку на Яндекс Картах</a>
      <iframe src="https://yandex.ru/map-widget/v1/?ll=38.591409%2C55.944848&amp;z=11&amp;pt=38.591409%2C55.944848%2Cpm2blm" title="Пасека Каленова на карте" loading="lazy" />
    </div>
    <section class="kl-sec kl-panel kl-split">
      <div class="kl-text">
        <h2 class="kl-h2">Задать вопрос</h2>
        <p>Вопрос и ответ появятся на сайте после проверки. Срочное лучше решить по телефону.</p>
      </div>
      <KlForm form="ask" btn="Отправить" moderated />
    </section>
  </div>
</template>

<style lang="scss">
.kl {
  .kl-con__map {
    height: 520px;
    margin-top: 56px;
  }
  .kl-con__addr {
    font-size: 20px;
  }
  .kl-con__tel {
    a {
      display: block;
      font-size: 26px;
      font-weight: 500;
      line-height: 1.3;
      letter-spacing: -0.02em;
      text-decoration: none;
      white-space: nowrap;
    }
    small {
      display: block;
      margin-bottom: 14px;
      font-size: 14px;
      color: var(--kl-muted);
    }
  }
}
</style>
