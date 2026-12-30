<script lang="ts" setup>
import { mpContacts } from '~/utils/medpolyana'
import MpForm from '~/components/redesign/medpolyana/MpForm.vue'

useSeoMeta({ title: 'Контакты | Медовая поляна, концепт редизайна' })
</script>

<template>
  <div class="mp-wrap mp-page">
    <div class="mp-page__head"><h1 class="mp-h1">Контакты</h1></div>
    <div class="mp-cont">
      <div class="mp-cont__info">
        <p class="mp-cont__tel"><a :href="mpContacts.tel">{{ mpContacts.phone }}</a></p>
        <p>{{ mpContacts.calls }}</p>
        <h2>{{ mpContacts.place }}</h2>
        <p>{{ mpContacts.address }}<br />{{ mpContacts.hours }}</p>
        <p class="mp-cont__links">
          <a class="mp-link" :href="`mailto:${mpContacts.mail}`">{{ mpContacts.mail }}</a>
          <a class="mp-link" :href="mpContacts.wa" target="_blank" rel="noopener">WhatsApp</a>
          <a class="mp-link" :href="mpContacts.tg" target="_blank" rel="noopener">Telegram</a>
          <a class="mp-link" :href="mpContacts.vk" target="_blank" rel="noopener">ВКонтакте</a>
        </p>
      </div>
      <div class="mp-map">
        <a class="mp-link" :href="mpContacts.map" target="_blank" rel="noopener">Открыть в Яндекс Картах</a>
        <iframe :src="mpContacts.frame" title="ТЦ «Центральный» на карте" loading="lazy" />
      </div>
    </div>
    <section class="mp-sec mp-cont mp-cont--form">
      <h2 class="mp-h2">Оставить заявку</h2>
      <MpForm />
    </section>
  </div>
</template>

<style lang="scss">
.mp {
  .mp-cont {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
    gap: 48px;
  }
  .mp-cont__info {
    align-self: center;
    h2 {
      margin: 36px 0 8px;
      font-size: 26px;
    }
    p {
      color: var(--mp-muted);
    }
  }
  .mp-cont__tel {
    font-size: 32px;
    font-weight: 450;
    a {
      color: var(--mp-ink);
      text-decoration: none;
      white-space: nowrap;
    }
  }
  p.mp-cont__links {
    display: grid;
    gap: 8px;
    justify-items: start;
    margin-top: 32px;
  }
}
@media (max-width: 989px) {
  .mp {
    .mp-cont {
      grid-template-columns: minmax(0, 1fr);
      gap: 32px;
    }
    .mp-cont .mp-map {
      min-height: 340px;
    }
  }
}
</style>
