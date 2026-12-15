<script lang="ts" setup>
import { chContacts, chPath, chTel } from '~/utils/cleverhobby'
import ChPhone from '~/components/redesign/cleverhobby/ChPhone.vue'
import ChIcon from '~/components/redesign/cleverhobby/ChIcon.vue'

useSeoMeta({ title: 'Оптовикам — Клевер | Концепт редизайна' })
const route = useRoute()

// Преимущества — текст оригинала, сокращённые заголовки свои
const pros = [
  {
    t: 'Своё производство в Москве',
    d: 'Наличие собственной производственной базы в Москве гарантирует клиентам максимальную комплектацию заказа и быструю логистику.',
  },
  {
    t: 'Новинки весь год',
    d: 'Собственная команда разработчиков выпускает только востребованный покупателем товар, постоянно отслеживая новые интересные направления и персонажей.',
  },
  {
    t: 'Не спорим с соседями на полке',
    d: 'Ассортимент строится так, чтобы не конкурировать с продукцией других производителей на полках наших клиентов. Красивый дизайн, качественная упаковка и доступная цена дают быстрый товарооборот.',
  },
  {
    t: 'Полная комплектация',
    d: 'Сравнивая оптовые цены, обратите внимание на разнообразие комплектующих и качество материалов: по ним у наборов «Клевера» нет аналогов на рынке.',
  },
  {
    t: 'Сертификат ТР ТС 008/2011',
    d: 'Продукция имеет сертификат соответствия Таможенного союза «О безопасности игрушек», утверждённый Решением КТС от 23 сентября 2011 года № 798.',
  },
]

// Письмо за прайсом: оригинал просит прислать на почту эти 8 пунктов. Концепт собирает письмо из полей, но не отправляет.
const profiles = ['Оптовая торговля', 'Оптово-розничная торговля', 'Сеть магазинов', 'Магазин', 'Отдел в магазине', 'Интернет-магазин', 'Другое']
const form = reactive({
  name: '',
  company: '',
  city: '',
  profile: '',
  phone: '',
  email: '',
  about: '',
  ask: typeof route.query.art === 'string' ? `Прайс-лист и условия поставки. Интересует набор ${route.query.art}.` : 'Прайс-лист и условия поставки.',
})
const err = ref('')
const ready = ref(false)
const copied = ref(false)
const letter = computed(() =>
  [
    'Здравствуйте! Прошу прислать прайс-лист.',
    '',
    `ФИО контактного лица: ${form.name}`,
    `Компания: ${form.company}`,
    `Город: ${form.city}`,
    `Профиль компании: ${form.profile}`,
    `Телефон: ${form.phone}`,
    `E-mail: ${form.email}`,
    form.about ? `О компании: ${form.about}` : '',
    `Запрос: ${form.ask}`,
  ]
    .filter((l, i) => l || i === 1)
    .join('\n'),
)
const bad = ref<string[]>([])
const make = () => {
  const miss = (['name', 'company', 'city'] as const).filter((k) => !form[k].trim())
  bad.value = []
  if (miss.length) {
    bad.value = [...miss]
    return (err.value = 'Заполните имя, компанию и город')
  }
  if (!form.profile) return ((bad.value = ['profile']), (err.value = 'Выберите профиль компании'))
  if (form.phone.replace(/\D/g, '').length < 11) return ((bad.value = ['phone']), (err.value = 'Проверьте номер телефона'))
  if (!/^\S+@\S+\.\S+$/.test(form.email)) return ((bad.value = ['email']), (err.value = 'Проверьте e-mail'))
  err.value = ''
  ready.value = true
  copied.value = false
}
const copy = async () => {
  try {
    await navigator.clipboard.writeText(letter.value)
    copied.value = true
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <div class="ch-wrap ch-page ch-opt-page">
    <nav class="ch-crumbs" aria-label="Навигация">
      <NuxtLink :to="chPath()">Главная</NuxtLink>
      <span>Оптовикам</span>
    </nav>
    <h1>Наборы для творчества оптом</h1>
    <p class="ch-lead">Мы продаём наши наборы оптом и сегодня отправляем их в большинство регионов страны. Прайс-лист высылаем по запросу.</p>

    <div class="ch-opt-page__deal">
      <div>
        <b>Бесплатная доставка от 20 000 ₽</b>
        <p>В пределах МКАД до склада покупателя или транспортной компании, которую вы укажете.</p>
      </div>
      <div>
        <b>По всей России</b>
        <p>Отправляем наборы в большинство регионов страны.</p>
      </div>
    </div>

    <section class="ch-sec">
      <div class="ch-head2"><h2>Почему с нами удобно работать</h2></div>
      <div class="ch-pros">
        <div v-for="p in pros" :key="p.t" class="ch-pros__item">
          <h3>{{ p.t }}</h3>
          <p>{{ p.d }}</p>
        </div>
      </div>
    </section>

    <section id="letter" class="ch-sec">
      <div class="ch-letter">
        <div class="ch-letter__intro">
          <h2>Запросить прайс-лист</h2>
          <p>Заполните поля, и мы соберём письмо на {{ chContacts.email }} со всем, что нужно отделу продаж для ответа.</p>
          <p class="ch-letter__or">
            Или позвоните: <a :href="chTel(chContacts.phone)">{{ chContacts.phone }}</a>
          </p>
        </div>

        <form v-if="!ready" class="ch-letter__form" novalidate @submit.prevent="make">
          <label class="ch-field" :class="{ 'is-bad': bad.includes('name') }">ФИО контактного лица<input v-model="form.name" type="text" autocomplete="name" required /></label>
          <label class="ch-field" :class="{ 'is-bad': bad.includes('company') }">Название компании<input v-model="form.company" type="text" autocomplete="organization" required /></label>
          <label class="ch-field" :class="{ 'is-bad': bad.includes('city') }">Город<input v-model="form.city" type="text" autocomplete="address-level2" required /></label>
          <label class="ch-field" :class="{ 'is-bad': bad.includes('profile') }"
            >Профиль компании
            <select v-model="form.profile" required>
              <option value="" disabled>Выберите</option>
              <option v-for="p in profiles" :key="p">{{ p }}</option>
            </select>
          </label>
          <label class="ch-field" :class="{ 'is-bad': bad.includes('phone') }">Телефон<ChPhone v-model="form.phone" /></label>
          <label class="ch-field" :class="{ 'is-bad': bad.includes('email') }">E-mail<input v-model="form.email" type="email" autocomplete="email" required /></label>
          <label class="ch-field ch-letter__wide">О компании<textarea v-model="form.about" placeholder="Сколько магазинов, какой ассортимент, где продаёте" /></label>
          <label class="ch-field ch-letter__wide">Ваш запрос<textarea v-model="form.ask" /></label>
          <p v-if="err" class="ch-letter__err" role="alert">{{ err }}</p>
          <div class="ch-letter__wide ch-letter__go">
            <button type="submit" class="ch-btn ch-btn--main">Собрать письмо</button>
          </div>
        </form>

        <div v-else class="ch-letter__done">
          <p class="ch-letter__demo">
            Демо: в концепте письмо никуда не уходит. На сайте кнопка откроет почту с этим текстом, адресом {{ chContacts.email }} и темой «Запрос
            прайс-листа».
          </p>
          <pre>{{ letter }}</pre>
          <div class="ch-letter__go">
            <button type="button" class="ch-btn ch-btn--main" @click="copy"><ChIcon name="copy" />{{ copied ? 'Скопировано' : 'Скопировать текст' }}</button>
            <button type="button" class="ch-btn ch-btn--line" @click="ready = false">Изменить</button>
          </div>
        </div>
      </div>
    </section>

    <section class="ch-sec">
      <div class="ch-head2"><h2>Реквизиты</h2></div>
      <dl class="ch-req">
        <div>
          <dt>Сокращённое наименование</dt>
          <dd>{{ chContacts.legal }}</dd>
        </div>
        <div>
          <dt>Почтовый адрес</dt>
          <dd>{{ chContacts.post }}</dd>
        </div>
        <div>
          <dt>Электронный адрес</dt>
          <dd>
            <a :href="`mailto:${chContacts.email}`">{{ chContacts.email }}</a>
          </dd>
        </div>
        <div>
          <dt>Телефон/факс</dt>
          <dd>
            <a :href="chTel(chContacts.phone)">{{ chContacts.phone }}</a>
          </dd>
        </div>
      </dl>
    </section>
  </div>
</template>

<style lang="scss">
.ch .ch-opt-page {
  &__deal {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px;
    margin-top: 40px;
    > div {
      padding: 32px;
      border-radius: var(--ch-panel);
      background: var(--ch-pale);
    }
    b {
      font-size: 24px;
      font-weight: 600;
    }
    p {
      margin-top: 8px;
      color: var(--ch-muted);
    }
  }
}
.ch .ch-letter {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 7fr);
  gap: 56px;
  padding: 56px;
  border-radius: var(--ch-panel);
  background: var(--ch-pale);
  &__intro {
    h2 {
      font-size: 36px;
    }
    p {
      margin-top: 14px;
      color: var(--ch-muted);
    }
  }
  &__or a {
    color: var(--ch-ink);
    font-weight: 600;
    white-space: nowrap;
  }
  &__form {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px 20px;
  }
  &__wide {
    grid-column: 1 / -1;
  }
  &__err {
    grid-column: 1 / -1;
    color: #b3261e;
    font-weight: 600;
  }
  &__go {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }
  &__done {
    display: grid;
    gap: 18px;
    pre {
      margin: 0;
      padding: 24px;
      border-radius: var(--ch-r);
      background: #fff;
      font-family: inherit;
      font-size: 15px;
      white-space: pre-wrap;
      word-break: break-word;
    }
  }
  &__demo {
    padding: 14px 18px;
    border-radius: var(--ch-s);
    border: 1px solid var(--ch-berry);
    background: #fff;
    font-size: 14px;
  }
}
@media (max-width: 1199px) {
  .ch .ch-letter {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
}
@media (max-width: 768px) {
  .ch .ch-opt-page__deal {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
    margin-top: 28px;
    > div {
      padding: 24px 20px;
      border-radius: 24px;
    }
    b {
      font-size: 20px;
    }
  }
  .ch .ch-letter {
    padding: 28px 20px;
    border-radius: 24px;
    &__intro h2 {
      font-size: 28px;
    }
    &__form {
      grid-template-columns: minmax(0, 1fr);
    }
    &__go .ch-btn {
      flex: 1 1 100%;
    }
  }
}
</style>
