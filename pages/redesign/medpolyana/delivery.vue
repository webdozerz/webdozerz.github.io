<script lang="ts" setup>
useSeoMeta({ title: 'Оплата и доставка | Медовая поляна, концепт редизайна' })
const rows = [
  { n: 'Центр Уфы и Дёма', p: 'Бесплатно от 3 литров', t: 'Исторический центр до Дома Печати, а также Дёма.' },
  { n: 'Черниковка и Затон', p: 'По тарифу Яндекса', t: 'Вы платите только курьеру Яндекса.' },
  { n: 'По России', p: 'По тарифу компании', t: 'Почта России, СДЭК или КИТ. Стоимость зависит от компании, города и веса.' },
]
</script>

<template>
  <div class="mp-wrap mp-page">
    <div class="mp-page__head">
      <h1 class="mp-h1">Оплата и доставка</h1>
      <p class="mp-lead">Отправляем после полной предоплаты. Доставку оплачивает покупатель.</p>
    </div>
    <div class="mp-ways">
      <section v-for="r in rows" :key="r.n">
        <h2>{{ r.n }}</h2>
        <p class="mp-ways__p">{{ r.p }}</p>
        <p>{{ r.t }}</p>
      </section>
    </div>
    <section class="mp-sec mp-pay">
      <h2 class="mp-h2">Как оплатить</h2>
      <div>
        <h3>Перевод на карту Сбербанка</h3>
        <p>Укажите, пожалуйста, ваши ФИО и номер заказа.</p>
        <h3>При заказе в Уфе</h3>
        <p>Покупка и доставка оплачиваются на карту Сбербанка до отправки. За порчу товара курьерской службой мы ответственности не несём.</p>
      </div>
    </section>
  </div>
</template>

<style lang="scss">
.mp {
  .mp-ways {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
    section {
      padding: 36px;
      border-radius: var(--mp-panel);
      background: var(--mp-pale);
    }
    h2 {
      font-size: 26px;
    }
    p {
      color: var(--mp-muted);
    }
    p.mp-ways__p {
      margin: 12px 0 40px;
      font-weight: 450;
      color: var(--mp-main);
    }
  }
  .mp-pay {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr);
    gap: 24px 48px;
    h3 {
      font-size: 20px;
    }
    p {
      margin-top: 8px;
      max-width: 60ch;
      color: var(--mp-muted);
    }
    p + h3 {
      margin-top: 28px;
    }
  }
}
@media (max-width: 989px) {
  .mp {
    .mp-ways,
    .mp-pay {
      grid-template-columns: minmax(0, 1fr);
    }
    .mp-ways section {
      padding: 28px 24px;
    }
    .mp-ways p.mp-ways__p {
      margin-bottom: 16px;
    }
  }
}
</style>
