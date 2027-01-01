<script lang="ts" setup>
useSeoMeta({ title: 'Как заказать | Пасека Здоровья Букиных, концепт' })
</script>

<template>
  <div class="pz-wrap pz-page">
    <header class="pz-page__head"><h1 class="pz-h1">Как сделать заказ</h1></header>
    <div class="pz-how">
      <section><h2 class="pz-h3">По телефону</h2><p>Позвоните по номеру <a :href="pzContacts.tel" class="pz-link">{{ pzContacts.phone }}</a> с 9:00 до 21:00 и сделайте заказ.</p></section>
      <section><h2 class="pz-h3">По почте</h2><p>Отправьте заявку на <a :href="`mailto:${pzContacts.mail}`" class="pz-link">{{ pzContacts.mail }}</a>.</p></section>
      <section><h2 class="pz-h3">Через сайт</h2><p>Найдите товар в <NuxtLink :to="pzPath('/catalog')" class="pz-link">каталоге</NuxtLink> или через поиск, выберите фасовку и положите в корзину. Минимальный заказ 500 ₽.</p></section>
    </div>
    <section id="faq" class="pz-sec">
      <h2 class="pz-h2">Вопрос-ответ</h2>
      <div class="pz-faq"><details v-for="f in pzFaq" :key="f.q"><summary>{{ f.q }}</summary><p>{{ f.a }}</p></details></div>
    </section>
  </div>
</template>

<style lang="scss">
.pz .pz-how {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 56px;
  p {
    margin-top: 12px;
  }
}
.pz .pz-faq {
  max-width: 860px;
  margin-top: 28px;
  details {
    border-bottom: 1px solid var(--pz-line);
  }
  summary {
    display: flex;
    justify-content: space-between;
    gap: 24px;
    padding: 20px 0;
    font-size: 21px;
    cursor: pointer;
    list-style: none;
    &::-webkit-details-marker {
      display: none;
    }
    &::after {
      content: '+';
      color: var(--pz-main);
    }
    &:hover {
      color: var(--pz-main);
    }
  }
  details[open] summary::after {
    content: '−';
  }
  p {
    max-width: 64ch;
    padding-bottom: 24px;
  }
}
@media (max-width: 768px) {
  .pz .pz-how {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
}
</style>
