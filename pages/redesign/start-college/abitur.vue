<script lang="ts" setup>
import {
  stcAbitur, stcAbiturDocs, stcApplyDocs, stcContacts, stcMoney, stcPath, stcPayDocs, stcPrice, stcSpecs, stcTel,
} from '~/utils/startCollege'
import { useStcUi } from '~/composables/useStartCollege'
import ScDocs from '~/components/redesign/start-college/ScDocs.vue'
import ScPlaces from '~/components/redesign/start-college/ScPlaces.vue'

useSeoMeta({ title: 'Абитуриенту — СтАрт-Колледж | Концепт редизайна' })
const ui = useStcUi()
const now = ref('komissiya')
let io: IntersectionObserver | null = null
onMounted(() => {
  io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (now.value = e.target.id)), { rootMargin: '-15% 0px -70%' })
  stcAbitur.forEach((s) => {
    const el = document.getElementById(s.id)
    if (el) io?.observe(el)
  })
})
onBeforeUnmount(() => io?.disconnect())
</script>

<template>
  <div class="stc-wrap stc-page">
    <h1 class="stc-h1">Абитуриенту</h1>
    <p class="stc-lead stc-ab__lead">Зачисляем на первый курс по личному заявлению. Приём 2026 года завершён, но по его условиям можно готовиться к следующему набору.</p>

    <div class="stc-side">
      <nav class="stc-side__nav" aria-label="Разделы страницы">
        <NuxtLink v-for="s in stcAbitur" :key="s.id" :to="stcPath(`/abitur#${s.id}`)" :class="{ 'is-on': now === s.id }">{{ s.n }}</NuxtLink>
      </nav>
      <div class="stc-side__body">
        <section id="komissiya">
          <h2 class="stc-h2">Приемная комиссия</h2>
          <div class="stc-panel stc-ab__com">
            <div>
              <a :href="stcTel(stcContacts.phone)" class="stc-ab__tel">{{ stcContacts.phone }}</a>
              <a :href="stcTel(stcContacts.phone2)">{{ stcContacts.phone2 }}, дополнительный</a>
              <a :href="`mailto:${stcContacts.priem}`">{{ stcContacts.priem }}</a>
              <button type="button" class="stc-btn stc-btn--main" @click="ui.call.value = true">Перезвоните мне</button>
            </div>
            <div>
              <b>{{ stcContacts.priemHours }}</b>
              <span>{{ stcContacts.priemAddress }}</span>
              <span>Председатель: Щепёткина Олеся Витальевна</span>
              <span>Ответственный секретарь: Сапожкова Елена Валерьевна</span>
            </div>
          </div>
        </section>

        <section id="sroki">
          <h2 class="stc-h2">Сроки приёма</h2>
          <dl class="stc-rows">
            <div><dt>Начало приёма</dt><dd>Не позднее 20 июня 2026 года</dd></div>
            <div><dt>Очно, с творческими испытаниями</dt><dd>До 10 августа 2026 года</dd></div>
            <div><dt>Очно</dt><dd>До 15 августа 2026 года, при наличии свободных мест до 25 ноября</dd></div>
            <div><dt>Очно-заочно</dt><dd>До 1 декабря 2026 года</dd></div>
          </dl>
        </section>

        <section id="zayavlenie">
          <h2 class="stc-h2">Документы</h2>
          <div class="stc-text">
            <p>Понадобятся документ, удостоверяющий личность и гражданство, документ об образовании (оригиналы или копии) и 4 фотографии.</p>
            <p>Подать их можно лично в приёмной комиссии или по почте заказным письмом с уведомлением.</p>
          </div>
          <h3 class="stc-h3">Заполнить и принести</h3>
          <ScDocs :items="stcApplyDocs" />
          <h3 class="stc-h3">Правила и положения</h3>
          <ScDocs :items="stcAbiturDocs" />
        </section>

        <section id="ispytaniya">
          <h2 class="stc-h2">Вступительные испытания</h2>
          <dl class="stc-rows">
            <div v-for="s in stcSpecs" :key="s.id">
              <dt>{{ s.n }}</dt>
              <dd>
                {{ s.exam }}<template v-if="s.examUrl">. <a :href="s.examUrl" target="_blank" rel="noopener" class="stc-link">Программа испытаний</a></template>
              </dd>
            </div>
          </dl>
        </section>

        <section id="mesta">
          <h2 class="stc-h2">Контрольные цифры приема</h2>
          <p class="stc-ab__p">Места на 2026/2027 учебный год по договорам об образовании. Бюджетных мест нет.</p>
          <ScPlaces />
        </section>

        <section id="stoimost">
          <h2 class="stc-h2">Стоимость</h2>
          <div class="stc-ab__price">
            <div class="stc-panel"><span>Очно</span><b>{{ stcMoney(stcPrice.day) }}</b><span>за учебный год</span></div>
            <div class="stc-panel"><span>Очно-заочно</span><b>{{ stcMoney(stcPrice.mixed) }}</b><span>за учебный год</span></div>
          </div>
          <p class="stc-ab__p">Цена одинаковая для всех трёх специальностей, указана на 2026/2027 учебный год.</p>
          <ScDocs :items="stcPayDocs" />
        </section>

        <section id="obshchezhitie">
          <h2 class="stc-h2">Общежитие</h2>
          <p>Общежитие в образовательной организации не предусмотрено.</p>
        </section>

        <section id="prikazy">
          <h2 class="stc-h2">Приказы о зачислении</h2>
          <p>Приказы пока не опубликованы. О зачислении можно спросить в приёмной комиссии: <a :href="stcTel(stcContacts.phone)" class="stc-link">{{ stcContacts.phone }}</a></p>
        </section>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.stc {
  p.stc-ab__lead {
    max-width: 780px;
    margin-top: 20px;
  }

  p.stc-ab__p {
    margin: 0 0 24px;
  }

  .stc-ab__com {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 32px 48px;

    > div {
      display: grid;
      align-content: start;
      justify-items: start;
      gap: 8px;
    }

    .stc-btn {
      margin-top: 14px;
    }
  }

  .stc-ab__tel {
    font-size: 28px;
    font-weight: 500;
    line-height: 1.2;
    white-space: nowrap;
  }

  .stc-ab__price {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
    margin-bottom: 24px;

    > div {
      padding: 32px;
    }

    b {
      display: block;
      margin: 6px 0;
      font-size: clamp(26px, 3.4vw, 46px);
      font-weight: 500;
      line-height: 1.1;
      letter-spacing: -0.03em;
      white-space: nowrap;
    }

    span {
      color: var(--stc-mute);
    }
  }
}

@media (max-width: 768px) {
  .stc {
    .stc-ab__com {
      grid-template-columns: minmax(0, 1fr);
    }

    .stc-ab__price {
      gap: 12px;

      > div {
        padding: 22px 18px;
      }
    }
  }
}
</style>
