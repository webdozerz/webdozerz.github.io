<script lang="ts" setup>
// AO «Кухня по номеру»: форма кухни и фасады → их настоящие проекты из архива: фото, номер, план сверху по размерам стен, параметры.
// Покупатель звонит и называет номер — так у «Донатора» и заказывают; на Битриксе это фильтр по свойствам проектов, которые уже заполнены.
import { DN_KITCHEN, dnContacts, dnImg, dnMail, dnPath, dnProjects, dnSecName, dnShapes, dnShort, dnSize, dnTel, dnTotals } from '~/utils/donator'
import DnIcon from './DnIcon.vue'
import DnPlan from './DnPlan.vue'

const kitchens = dnProjects.filter((p) => DN_KITCHEN.includes(p.gid) && p.walls.length && p.shape)
const facades = [
  { gid: 83, n: 'Эмаль' },
  { gid: 82, n: 'Плёнка' },
  { gid: 84, n: 'Массив' },
  { gid: 85, n: 'Пластик' },
]
const shape = ref('')
const gid = ref(0)
const i = ref(0)
const fits = (s: string, g: number) => kitchens.filter((p) => (!s || p.shape === s) && (!g || p.gid === g))
const list = computed(() => fits(shape.value, gid.value))
const cur = computed(() => list.value[Math.min(i.value, list.value.length - 1)] ?? kitchens[0])
watch([shape, gid], () => (i.value = 0))
const go = (d: number) => {
  const n = list.value.length
  i.value = (i.value + d + n) % n
}
const pick = (kind: 'shape' | 'gid', v: string | number) => {
  if (kind === 'shape') shape.value = shape.value === v ? '' : (v as string)
  else gid.value = gid.value === v ? 0 : (v as number)
}

const facts = computed(() => {
  const p = cur.value.params
  return [
    { k: 'Размер', v: `${dnSize(cur.value.walls)} мм` },
    { k: 'Фасады', v: [p['Материал фасадов'], p['Цвет фасадов']].filter(Boolean).join(', ') || '—' },
    { k: 'Столешница', v: [p['Материал столешницы'], p['Цвет столешницы']].filter(Boolean).join(', ') || '—' },
    { k: 'Ручки', v: p['Ручки'] || '—' },
    { k: 'Изготовлена', v: cur.value.year ? `${cur.value.year} год` : '—' },
  ]
})
const mail = computed(() =>
  dnMail(
    'Расчёт кухни',
    `Здравствуйте! Хочу кухню, похожую на проект (${cur.value.num}).\nФорма: ${shape.value || cur.value.shape}\nРазмеры моих стен, мм: \nАдрес для замера: \n`,
  ),
)
</script>

<template>
  <section class="dn-hook" aria-label="Кухня по номеру">
    <div class="dn-hook__side">
      <h1 class="dn-hook__h">Проектируем, производим, <span>устанавливаем</span></h1>
      <p class="dn-hook__lead">
        Кухни, шкафы-купе и мебель на заказ в Мытищах с 1999 года. В архиве {{ dnTotals.projects }} проектов. Найдите похожий и назовите номер консультанту.
      </p>

      <div class="dn-hook__pick" role="group" aria-label="Форма кухни">
        <span class="dn-hook__label">Форма кухни</span>
        <div class="dn-hook__row">
          <button
            v-for="s in dnShapes"
            :key="s"
            type="button"
            class="dn-chip dn-hook__shape"
            :class="{ 'is-on': shape === s }"
            :aria-pressed="shape === s"
            :disabled="!fits(s, gid).length"
            @click="pick('shape', s)"
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path v-if="s === 'Прямая'" d="M2 5h16" />
              <path v-else-if="s === 'Угловая'" d="M16 4H4v12" />
              <path v-else d="M4 16V4h12v12" />
            </svg>
            {{ s }}
          </button>
        </div>
      </div>
      <div class="dn-hook__pick" role="group" aria-label="Фасады">
        <span class="dn-hook__label">Фасады</span>
        <div class="dn-hook__row">
          <button
            v-for="f in facades"
            :key="f.gid"
            type="button"
            class="dn-chip"
            :class="{ 'is-on': gid === f.gid }"
            :aria-pressed="gid === f.gid"
            :disabled="!fits(shape, f.gid).length"
            @click="pick('gid', f.gid)"
          >
            {{ f.n }}
          </button>
        </div>
      </div>

      <div class="dn-hook__btns">
        <NuxtLink :to="dnPath(`/project/${cur.id}`)" class="dn-btn dn-btn--main">Смотреть проект ({{ cur.num }})</NuxtLink>
        <a :href="dnTel(dnContacts.phones[0])" class="dn-btn dn-btn--line">Позвонить и назвать номер</a>
      </div>
    </div>

    <div class="dn-hook__scene">
      <div class="dn-hook__photo">
        <img :key="cur.id" :src="dnImg(cur.pics[0])" :alt="cur.title" width="560" height="700" />
        <span class="dn-hook__num">({{ cur.num }})</span>
        <button type="button" class="dn-hook__arrow is-prev" aria-label="Предыдущий проект" @click="go(-1)"><DnIcon name="left" /></button>
        <button type="button" class="dn-hook__arrow is-next" aria-label="Следующий проект" @click="go(1)"><DnIcon name="right" /></button>
      </div>
      <div class="dn-hook__card">
        <div class="dn-hook__count">
          <span>{{ dnSecName(cur.gid) }}</span>
          <b>{{ Math.min(i, list.length - 1) + 1 }} из {{ list.length }}</b>
        </div>
        <p class="dn-hook__title">{{ dnShort(cur.title, 64) }}</p>
        <div class="dn-hook__plan">
          <DnPlan :walls="cur.walls" :shape="cur.shape" />
          <span>{{ cur.shape }}, вид сверху</span>
        </div>
        <dl class="dn-hook__facts">
          <div v-for="f in facts" :key="f.k">
            <dt>{{ f.k }}</dt>
            <dd :title="f.v">{{ f.v }}</dd>
          </div>
        </dl>
        <a :href="mail" class="dn-hook__mail">Прислать размеры своей кухни на расчёт</a>
      </div>
    </div>
  </section>
</template>

<style lang="scss">
.dn .dn-hook {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.25fr);
  gap: 56px;
  align-items: center;
  padding: 56px;
  border-radius: var(--dn-panel);
  background: var(--dn-pale);

  &__h {
    margin: 0;
    font-size: clamp(34px, 3.4vw, 50px);
    line-height: 1.08;
    letter-spacing: -0.02em;

    span {
      color: var(--dn-acc);
    }
  }

  &__lead {
    margin: 20px 0 32px;
    max-width: 30em;
    font-size: 17px;
    line-height: 1.55;
    color: var(--dn-mute);
  }

  &__pick + .dn-hook__pick {
    margin-top: 20px;
  }

  &__label {
    display: block;
    margin-bottom: 10px;
    font-size: 14px;
    color: var(--dn-mute);
  }

  &__row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  &__shape svg {
    width: 18px;
    height: 18px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2.6;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  &__btns {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 36px;
  }

  &__scene {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 20px;
    align-items: stretch;
  }

  &__photo {
    position: relative;
    min-height: 420px;
    border-radius: var(--dn-r);
    overflow: hidden;
    background: #e2e8e6;

    img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &__num {
    position: absolute;
    left: 16px;
    top: 16px;
    padding: 6px 14px;
    border-radius: 999px;
    background: #fff;
    font-size: 20px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  &__arrow {
    position: absolute;
    bottom: 16px;
    display: grid;
    place-items: center;
    width: 48px;
    height: 48px;
    border: 0;
    border-radius: 50%;
    background: #fff;
    color: var(--dn-ink);
    cursor: pointer;
    transition: background 0.2s, color 0.2s;

    &:hover {
      background: var(--dn-acc);
      color: #fff;
    }

    &.is-prev {
      right: 72px;
    }

    &.is-next {
      right: 16px;
    }
  }

  &__card {
    display: grid;
    grid-template-rows: auto auto 1fr auto auto;
    padding: 24px;
    border-radius: var(--dn-r);
    background: #fff;
    min-width: 0;
  }

  &__count {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    font-size: 13px;
    color: var(--dn-mute);

    b {
      font-weight: 500;
      color: var(--dn-ink);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
  }

  &__title {
    margin: 10px 0 0;
    height: 2.7em;
    overflow: hidden;
    font-size: 15px;
    line-height: 1.35;
    font-weight: 500;
  }

  &__plan {
    display: grid;
    align-content: center;
    justify-items: center;
    gap: 6px;
    min-height: 150px;
    margin: 12px 0;

    svg {
      width: 100%;
      height: 150px;
    }

    span {
      font-size: 12px;
      color: var(--dn-mute);
    }
  }

  &__facts {
    display: grid;
    gap: 8px;
    margin: 0;
    padding-top: 14px;
    border-top: 1px solid var(--dn-line);
    font-size: 13px;

    div {
      display: grid;
      grid-template-columns: 92px minmax(0, 1fr);
      gap: 8px;
    }

    dt {
      color: var(--dn-mute);
    }

    dd {
      margin: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  &__mail {
    margin-top: 16px;
    font-size: 13px;
    color: var(--dn-acc);
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  @media (max-width: 1400px) {
    gap: 40px;
    padding: 44px;
  }

  @media (max-width: 1199px) {
    grid-template-columns: minmax(0, 1fr);

    &__lead {
      margin-bottom: 24px;
    }
  }

  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: 28px 20px;

    &__side,
    &__scene {
      display: contents;
    }

    &__h {
      order: 1;
      font-size: 32px;
    }

    &__lead {
      order: 2;
      margin: 14px 0 20px;
      font-size: 16px;
    }

    &__pick {
      order: 3;
    }

    &__pick + .dn-hook__pick {
      order: 4;
      margin-top: 14px;
    }

    &__photo {
      order: 5;
      margin-top: 22px;
      min-height: 0;
      aspect-ratio: 4 / 5;
    }

    &__card {
      order: 6;
      margin-top: 12px;
    }

    &__btns {
      order: 7;
      margin-top: 20px;

      .dn-btn {
        flex: 1 1 100%;
      }
    }

    @media (max-width: 576px) {
      &__lead {
        display: none;
      }

      &__h {
        margin-bottom: 20px;
      }
    }

    &__row {
      flex-wrap: nowrap;
      mask-image: linear-gradient(90deg, #000 85%, transparent);
      overflow-x: auto;
      scrollbar-width: none;
      margin: 0 -20px;
      padding: 0 20px;

      &::-webkit-scrollbar {
        display: none;
      }
    }
  }
}
</style>
