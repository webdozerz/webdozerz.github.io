<script lang="ts" setup>
import PzForm from '~/components/redesign/svoyapaseka/PzForm.vue'

useSeoMeta({ title: 'Контакты | Пасека Здоровья Букиных, концепт' })
const fields = [
  { k: 'type', l: 'О чём пишете', t: 'select' as const, opts: ['Вопрос', 'Благодарность', 'Предложение', 'Жалоба'] },
  { k: 'text', l: 'Сообщение', t: 'area' as const, req: true },
  { k: 'order', l: 'Номер заказа' },
  { k: 'name', l: 'Имя', req: true },
  { k: 'mail', l: 'E-mail', t: 'email' as const, req: true },
  { k: 'tel', l: 'Телефон', t: 'tel' as const, req: true },
]
</script>

<template>
  <div class="pz-wrap pz-page">
    <header class="pz-page__head"><h1 class="pz-h1">Контакты</h1></header>
    <div class="pz-two">
      <div>
        <p class="pz-tel"><a :href="pzContacts.tel">{{ pzContacts.phone }}</a></p>
        <p class="pz-muted">Ежедневно с 9:00 до 21:00, без выходных. Через сайт заказы принимаем круглосуточно.</p>
        <p class="pz-tel pz-tel--sm"><a :href="pzContacts.tel2">{{ pzContacts.phone2 }}</a></p>
        <p class="pz-muted">Бесплатно по России</p>
        <p class="pz-tel pz-tel--sm"><a :href="`mailto:${pzContacts.mail}`">{{ pzContacts.mail }}</a></p>

        <div class="pz-prose">
          <h2>Пункт самовывоза</h2>
          <p>{{ pzContacts.address }}. С 11:00 до 20:00, кроме воскресенья. Перед приездом обязательно позвоните и уточните наличие.</p>
          <h2>Как добраться</h2>
          <p>Метро «Каширская», первый вагон из центра. Дальше 15 минут пешком (1 км) или автобус 607 до второй остановки «Управление механизации» и 500 метров по 1-му Котляковскому переулку в сторону центра. Двухэтажное красное здание «Ермак», правый подъезд.</p>
          <p><a :href="pzContacts.map" target="_blank" rel="noopener" class="pz-btn pz-btn--soft">Открыть на Яндекс Картах</a></p>
          <h2>Приезжайте на пасеку</h2>
          <p>Приглашаем всех желающих с июня по август. О поездке договоримся по телефону.</p>
        </div>
      </div>
      <div id="write" class="pz-panel"><h2 class="pz-h3 pz-writeh">Отправить сообщение</h2><PzForm :fields="fields" button="Отправить" done="Спасибо, сообщение принято." /></div>
    </div>
  </div>
</template>

<style lang="scss">
.pz .pz-tel {
  font-size: clamp(30px, 3.1vw, 46px);
  line-height: 1.2;
  letter-spacing: -0.02em;
  a {
    text-decoration: none;
    &:hover {
      color: var(--pz-main);
    }
  }
}
.pz .pz-tel--sm {
  margin-top: 24px;
  font-size: 26px;
}
.pz .pz-writeh {
  margin-bottom: 20px;
}
</style>
