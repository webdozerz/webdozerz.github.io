<script lang="ts" setup>
import {
  STC_START, stcContacts, stcEvents, stcImg, stcMoney, stcNews, stcPath, stcPrice, stcReviews, stcSpec, stcSpecs, stcStudentLinks, stcTeachers, stcTel, stcWhy,
} from '~/utils/startCollege'
import { useStcPick, useStcUi } from '~/composables/useStartCollege'
import ScDial from '~/components/redesign/start-college/ScDial.vue'
import ScPick from '~/components/redesign/start-college/ScPick.vue'
import ScMark from '~/components/redesign/start-college/ScMark.vue'

const pick = useStcPick()
const ui = useStcUi()
const spec = computed(() => stcSpec(pick.value.spec)!)
const who = ref(0)

const mail = ref('')
const mailErr = ref(false)
const mailOk = ref(false)
const subscribe = () => {
  mailErr.value = !/^\S+@\S+\.\S+$/.test(mail.value.trim())
  if (!mailErr.value) mailOk.value = true
}
</script>

<template>
  <div>
    <section class="stc-wrap stc-hero">
      <div class="stc-hero__text">
        <h1 class="stc-h1">Наслаждайтесь учёбой вместе со СтАрт</h1>
        <p class="stc-lead">Колледж Социальных Технологий в Томске. Выберите, как хотите учиться, и круг покажет ваш диплом.</p>
        <ScPick :spec="spec" choose />
        <div class="stc-btns">
          <NuxtLink :to="stcPath(`/specialnosty/${spec.id}`)" class="stc-btn stc-btn--main">О специальности</NuxtLink>
          <NuxtLink :to="stcPath('/abitur')" class="stc-btn stc-btn--line">Как поступить</NuxtLink>
        </div>
      </div>
      <ScDial :spec="spec" :base="pick.base" />
    </section>

    <section class="stc-wrap stc-sec">
      <div class="stc-sechead">
        <h2 class="stc-h2">Готовы учиться?</h2>
        <NuxtLink :to="stcPath('/specialnosty')" class="stc-link">Все направления</NuxtLink>
      </div>
      <div class="stc-specs">
        <NuxtLink v-for="s in stcSpecs" :key="s.id" :to="stcPath(`/specialnosty/${s.id}`)" class="stc-card stc-specs__card">
          <ScMark :id="s.id" />
          <h3 class="stc-h3">{{ s.n }}</h3>
          <p>{{ s.who }}</p>
          <span class="stc-link">Узнать</span>
        </NuxtLink>
      </div>
    </section>

    <section class="stc-wrap stc-sec stc-why">
      <figure>
        <img :src="stcImg('art.jpg')" alt="Сумки-шоперы, расписанные студентами: коты акрилом по ткани" width="1280" height="1065" loading="lazy" />
        <figcaption>Шоперы, расписанные для зооярмарки в помощь бездомным животным</figcaption>
      </figure>
      <div>
        <h2 class="stc-h2">Почему СтАрт-Колледж?</h2>
        <ul class="stc-why__list">
          <li v-for="w in stcWhy" :key="w">{{ w }}</li>
        </ul>
      </div>
    </section>

    <section class="stc-wrap stc-sec">
      <div class="stc-sechead">
        <h2 class="stc-h2">Встречайте нашу команду</h2>
        <NuxtLink :to="stcPath('/sveden/pedsostav')" class="stc-link">Педагогический состав</NuxtLink>
      </div>
      <ul class="stc-team">
        <li v-for="t in stcTeachers" :key="t.n">
          <img :src="stcImg(t.img)" :alt="t.n" width="720" height="900" loading="lazy" />
          <h3>{{ t.n }}</h3>
          <p>{{ t.p }}</p>
        </li>
      </ul>
      <p class="stc-team__text">
        Наши преподаватели — это команда профессионалов, которые объединяют глубокие знания и богатый практический опыт. Каждый студент чувствует внимание и поддержку, а
        занятия превращаются в увлекательное путешествие в мир профессии.
      </p>
    </section>

    <section class="stc-wrap stc-sec">
      <h2 class="stc-h2 stc-how__h">Как мы работаем</h2>
      <div class="stc-how">
        <div>
          <h3 class="stc-h3">Связь и поддержка</h3>
          <p>Приёмная комиссия на связи ежедневно с 12:00 до 17:00.</p>
          <button type="button" class="stc-link" @click="ui.call.value = true">Перезвоните мне</button>
        </div>
        <div>
          <h3 class="stc-h3">Онлайн-библиотека 24/7</h3>
          <p>Учебники и пособия в электронной библиотеке «Юрайт».</p>
          <a :href="stcStudentLinks[1].url" target="_blank" rel="noopener" class="stc-link">Открыть библиотеку</a>
        </div>
        <div>
          <h3 class="stc-h3">Сообщество</h3>
          <p>Жизнь колледжа, события и новости во ВКонтакте и Telegram.</p>
          <span class="stc-how__two">
            <a :href="stcContacts.vk" target="_blank" rel="noopener" class="stc-link">ВКонтакте</a>
            <a :href="stcContacts.tg" target="_blank" rel="noopener" class="stc-link">Telegram</a>
          </span>
        </div>
      </div>
    </section>

    <section class="stc-wrap stc-sec">
      <div class="stc-panel stc-say">
        <h2 class="stc-h2">Что говорят наши студенты</h2>
        <blockquote>
          <p>{{ stcReviews[who].t }}</p>
        </blockquote>
        <div class="stc-say__who" role="group" aria-label="Выбрать отзыв">
          <button v-for="(r, i) in stcReviews" :key="r.n" type="button" :aria-pressed="who === i" @click="who = i">
            <img :src="stcImg(r.img)" alt="" width="56" height="56" loading="lazy" />
            <span><b>{{ r.n }}</b>{{ r.c }}</span>
          </button>
        </div>
      </div>
    </section>

    <section class="stc-wrap stc-sec stc-events">
      <div>
        <h2 class="stc-h2">Лекции и мастер-классы</h2>
        <p class="stc-lead">Хотите узнать больше?</p>
        <a href="https://vk.com/startcollege?z=photo-231411515_457239053%2F097eb131ce7ff14fdc" target="_blank" rel="noopener" class="stc-btn stc-btn--line">Все события</a>
      </div>
      <ul>
        <li v-for="e in stcEvents" :key="e.n">
          <span class="stc-events__date"><b>{{ e.d }}</b>{{ e.m }}</span>
          <h3 class="stc-h3">{{ e.n }}</h3>
          <span class="stc-events__kind">{{ e.k }}, {{ e.time }}</span>
        </li>
      </ul>
    </section>

    <section class="stc-wrap stc-sec">
      <div class="stc-sechead">
        <h2 class="stc-h2">Наши новости</h2>
        <a :href="stcContacts.vk" target="_blank" rel="noopener" class="stc-link">Все новости</a>
      </div>
      <div class="stc-news">
        <article v-for="n in stcNews" :key="n.n">
          <img :src="stcImg(n.img)" :alt="n.n" width="720" height="540" loading="lazy" />
          <time>{{ n.d }}</time>
          <h3 class="stc-h3">{{ n.n }}</h3>
          <p>{{ n.t }}</p>
        </article>
      </div>
    </section>

    <section class="stc-wrap stc-sec">
      <div class="stc-go">
        <div>
          <h2 class="stc-h2">Набор {{ STC_START }} года</h2>
          <p>Год обучения стоит {{ stcMoney(stcPrice.day) }} очно и {{ stcMoney(stcPrice.mixed) }} очно-заочно. Для поступления нужны паспорт, документ об образовании и 4 фотографии.</p>
        </div>
        <div class="stc-go__side">
          <a :href="stcTel(stcContacts.phone)" class="stc-go__tel">{{ stcContacts.phone }}</a>
          <span>Приёмная комиссия, ежедневно с 12:00 до 17:00</span>
          <div class="stc-btns">
            <NuxtLink :to="stcPath('/abitur')" class="stc-btn stc-btn--white">Как поступить</NuxtLink>
            <button type="button" class="stc-btn stc-go__call" @click="ui.call.value = true">Перезвоните мне</button>
          </div>
        </div>
      </div>
    </section>

    <section class="stc-wrap stc-sec stc-sub">
      <h2 class="stc-h2">Подпишитесь на новости СтАрт-Колледжа</h2>
      <p v-if="mailOk" class="stc-form__ok" role="status">Спасибо! Это демо, адрес никуда не отправлен.</p>
      <form v-else class="stc-form" novalidate @submit.prevent="subscribe">
        <div class="stc-form__row">
          <label class="stc-field" :class="{ 'is-err': mailErr }">
            <span>Ваш адрес электронной почты</span>
            <input v-model="mail" type="email" autocomplete="email" placeholder="name@mail.ru" @input="mailErr = false" />
          </label>
          <button type="submit" class="stc-btn stc-btn--main">Подписаться</button>
        </div>
        <p v-if="mailErr" class="stc-form__err" role="alert">Проверьте адрес: нужен вид name@mail.ru</p>
      </form>
    </section>
  </div>
</template>

<style lang="scss">
.stc {
  .stc-hero {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 540px);
    align-items: center;
    gap: 88px;
    padding-top: 40px;

    &__text {
      display: grid;
      gap: 24px;
    }

    .stc-h1 {
      font-size: clamp(34px, 4vw, 58px);
    }

    .stc-lead {
      margin-top: -6px;
    }
  }

  .stc-specs {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;

    &__card {
      display: flex;
      flex-direction: column;
      min-height: 380px;
      padding: 36px;
      border-radius: var(--stc-panel);
      background: var(--stc-pale);

      .stc-mark {
        width: 112px;
        height: 112px;
        margin-bottom: 44px;
        transition: transform 0.35s;
      }

      &:hover .stc-mark {
        transform: rotate(-8deg);
      }

      p {
        margin: 12px 0 24px;
        color: var(--stc-mute);
      }

      .stc-link {
        margin-top: auto;
      }
    }
  }

  .stc-why {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
    align-items: center;
    gap: 80px;

    figure {
      margin: 0;
    }

    img {
      width: 100%;
      border-radius: var(--stc-panel);
    }

    figcaption {
      margin-top: 14px;
      font-size: 14px;
      color: var(--stc-mute);
    }

    ul.stc-why__list {
      margin-top: 32px;

      li {
        padding: 17px 0;
        border-top: 1px solid var(--stc-line);
        font-size: 19px;
        line-height: 1.35;
      }
    }
  }

  .stc-team {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 20px;

    img {
      width: 100%;
      border-radius: var(--stc-r);
    }

    h3 {
      margin-top: 18px;
      font-size: 20px;
    }

    p {
      margin-top: 4px;
      color: var(--stc-mute);
    }

    &__text {
      max-width: 860px;
      margin-top: 40px;
      font-size: 20px;
      line-height: 1.45;
    }
  }

  .stc-how {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;

    &__h {
      margin-bottom: 36px;
    }

    > div {
      display: flex;
      flex-direction: column;
      align-items: start;
      padding-top: 24px;
      padding-right: 32px;
      border-top: 1px solid var(--stc-ink);
    }

    p {
      margin: 10px 0 20px;
      color: var(--stc-mute);
    }

    .stc-link {
      margin-top: auto;
    }

    button {
      padding: 0;
      border: 0;
      background: none;
      cursor: pointer;
    }

    &__two {
      display: flex;
      gap: 20px;
      margin-top: auto;
    }
  }

  .stc-say {
    blockquote {
      display: flex;
      align-items: center;
      max-width: 1060px;
      min-height: 200px;
      margin: 28px 0 36px;
      font-size: clamp(19px, 1.9vw, 27px);
      line-height: 1.4;
    }

    &__who {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 8px;
      margin: 0 -14px -14px;
    }

    button {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 14px;
      border: 0;
      border-radius: var(--stc-r);
      background: none;
      font-size: 14px;
      line-height: 1.35;
      text-align: left;
      cursor: pointer;

      b {
        display: block;
        font-size: 16px;
        font-weight: 500;
      }

      &[aria-pressed='true'] {
        background: var(--stc-bg);
      }
    }

    img {
      flex: none;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      object-fit: cover;
    }
  }

  .stc-events {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.7fr);
    gap: 64px;

    .stc-lead {
      margin: 16px 0 28px;
    }

    li {
      display: grid;
      grid-template-columns: 130px minmax(0, 1fr) auto;
      align-items: baseline;
      gap: 6px 24px;
      padding: 24px 0;
      border-bottom: 1px solid var(--stc-line);

      &:first-child {
        padding-top: 0;
      }
    }

    &__date b {
      margin-right: 8px;
      font-size: 40px;
      font-weight: 500;
      line-height: 1;
      letter-spacing: -0.03em;
      color: var(--stc-acc);
    }

    &__kind {
      color: var(--stc-mute);
    }
  }

  .stc-news {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;

    img {
      width: 100%;
      aspect-ratio: 4 / 3;
      border-radius: var(--stc-r);
      object-fit: cover;
    }

    time {
      display: block;
      margin: 18px 0 6px;
      font-size: 14px;
      color: var(--stc-mute);
    }

    p {
      margin-top: 12px;
      padding-right: 16px;
    }
  }

  .stc-go {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
    gap: 40px 80px;
    padding: 64px;
    border-radius: var(--stc-panel);
    background: var(--stc-acc);
    color: var(--stc-on);

    p {
      max-width: 520px;
      margin-top: 20px;
      font-size: 19px;
    }

    &__tel {
      display: block;
      font-size: clamp(28px, 3vw, 42px);
      font-weight: 500;
      line-height: 1.1;
      letter-spacing: -0.02em;
      white-space: nowrap;
    }

    .stc-btns {
      margin-top: 28px;
    }

    span {
      display: block;
      margin-top: 8px;
    }

    .stc-btn.stc-go__call {
      border-color: color-mix(in srgb, var(--stc-on) 55%, transparent);
    }
  }

  .stc-sub {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: center;
    gap: 32px 80px;
  }
}

@media (max-width: 1199px) {
  .stc {
    .stc-hero {
      grid-template-columns: minmax(0, 1fr);
      gap: 48px;

      .stc-dial {
        width: 100%;
        max-width: 540px;
        margin: 0 auto;
      }
    }

    .stc-why {
      gap: 40px;
    }

    .stc-specs__card {
      padding: 28px;
    }
  }
}

@media (max-width: 989px) {
  .stc {
    .stc-why,
    .stc-events,
    .stc-go,
    .stc-sub {
      grid-template-columns: minmax(0, 1fr);
    }

    .stc-events {
      gap: 36px;
    }

    .stc-team,
    .stc-say__who {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .stc-news,
    .stc-specs,
    .stc-how {
      grid-template-columns: minmax(0, 1fr);
      gap: 28px;
    }

    .stc-specs {
      gap: 14px;

      &__card {
        min-height: 0;

        .stc-mark {
          width: 80px;
          height: 80px;
          margin-bottom: 24px;
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .stc {
    .stc-hero {
      gap: 24px;
      padding-top: 28px;

      /* круг стоит над выбором: видно, как он меняется под пальцем */
      &__text {
        display: contents;
      }

      .stc-dial {
        order: 1;
        max-width: 320px;
      }

      .stc-pick,
      .stc-btns {
        order: 2;
      }
    }

    .stc-team {
      gap: 24px 12px;

      h3 {
        margin-top: 12px;
        font-size: 17px;
      }

      p {
        font-size: 14px;
      }

      &__text {
        margin-top: 28px;
        font-size: 17px;
      }
    }

    .stc-why__list li {
      padding: 14px 0;
      font-size: 17px;
    }

    .stc-say {
      blockquote {
        align-items: start;
        min-height: 330px;
        margin: 20px 0 16px;
        font-size: 18px;
      }

      &__who {
        margin: 0 -12px -14px;
      }

      button {
        flex-direction: column;
        align-items: start;
        gap: 8px;
        padding: 12px;
      }
    }

    .stc-events li {
      grid-template-columns: 86px minmax(0, 1fr);

      .stc-events__kind {
        grid-column: 2;
      }
    }

    .stc-events__date b {
      font-size: 32px;
      margin-right: 0;
      display: block;
    }

    .stc-go {
      padding: 32px 22px;
    }
  }
}
</style>
