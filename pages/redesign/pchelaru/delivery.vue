<script lang="ts" setup>
import { klBooks, klContacts, klPath, klRub, klSet, klWednesday } from '~/utils/pchelaru'

useSeoMeta({ title: 'Доставка и оплата | Пасека Калёнова, концепт редизайна' })
const day = ref('')
onMounted(() => (day.value = klWednesday()))
</script>

<template>
  <div class="kl-wrap kl-page">
    <div class="kl-page__head">
      <h1 class="kl-h1">Доставка и оплата</h1>
      <p class="kl-lead">Продукты едут прямо с пасеки. За качество отвечаю лично.</p>
    </div>
    <div class="kl-solid">
      <div>
        <h2 class="kl-h2">В&nbsp;Москву по&nbsp;средам, бесплатно</h2>
        <p>С 12 до 14 часов, до любой станции метро в пределах Кольцевой линии. О месте и времени договариваемся во вторник, график встреч строго выдерживаю.</p>
      </div>
      <p class="kl-del__day"><template v-if="day">Ближайшая среда<b>{{ day }}</b></template></p>
    </div>
    <div class="kl-del kl-sec">
      <section>
        <h2>На пасеке</h2>
        <p>Маток, пчелопакеты и семьи забирают в Гаврилово. Без предоплаты: осмотрели, выбрали, рассчитались. Продукты можно купить в любой день, приезд согласуйте по телефону.</p>
        <NuxtLink :to="klPath('/contacts')" class="kl-link">Адрес и схема проезда</NuxtLink>
      </section>
      <section>
        <h2>Почтой России</h2>
        <p>Отправляю книги и маточное молочко. Книги после полной предоплаты, реквизиты присылаю в ответ на заявку.</p>
        <ul class="kl-rows">
          <li v-for="b in klBooks" :key="b.id"><NuxtLink :to="klPath(`/books/${b.id}`)"><span>{{ b.n }}</span><b>{{ klRub(b.post) }}</b></NuxtLink></li>
          <li><NuxtLink :to="klPath('/books/all')"><span>Все три книги</span><b>{{ klRub(klSet.post) }}</b></NuxtLink></li>
        </ul>
      </section>
      <section>
        <h2>Матки по Москве и области</h2>
        <p>В отдельных случаях привожу. Позвоните, договоримся: <a :href="klContacts.tel" class="kl-link">{{ klContacts.phone }}</a>.</p>
      </section>
    </div>
  </div>
</template>

<style lang="scss">
.kl {
  .kl-solid h2 + p {
    margin-top: 16px;
  }
  .kl-del__day {
    min-height: 72px;
    text-align: right;
    b {
      display: block;
      font-size: clamp(34px, 4vw, 56px);
      line-height: 1.1;
      letter-spacing: -0.03em;
    }
  }
  .kl-del {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 56px;
    h2 {
      margin-bottom: 14px;
      font-size: 26px;
    }
    p + a,
    .kl-rows {
      display: block;
      margin-top: 20px;
    }
    .kl-rows a {
      padding: 12px 0;
    }
  }
}
@media (max-width: 989px) {
  .kl {
    .kl-del {
      grid-template-columns: minmax(0, 1fr);
      gap: 44px;
    }
    .kl-del__day {
      text-align: left;
    }
  }
}
</style>
