<script lang="ts" setup>
// Выбор абитуриента: после какого класса, специальность, форма. Без specs — на странице самой специальности.
import { stcFormName, stcMoney, stcPlural, stcPrice, stcSpecs } from '~/utils/startCollege'
import type { StcForm, StcSpec } from '~/utils/startCollege'
import { useStcPick } from '~/composables/useStartCollege'

const props = defineProps<{ spec: StcSpec; choose?: boolean }>()
const pick = useStcPick()
const forms: StcForm[] = ['day', 'mixed']
const places = computed(() => props.spec.places[pick.value.base][pick.value.form])
</script>

<template>
  <div class="stc-pick">
    <div class="stc-pick__row">
      <fieldset>
        <legend>После какого класса</legend>
        <div class="stc-seg">
          <button v-for="b in (['9', '11'] as const)" :key="b" type="button" :aria-pressed="pick.base === b" @click="pick.base = b">{{ b }} класса</button>
        </div>
      </fieldset>
      <fieldset>
        <legend>Форма обучения</legend>
        <div class="stc-seg">
          <button v-for="f in forms" :key="f" type="button" :aria-pressed="pick.form === f" @click="pick.form = f">{{ stcFormName[f] }}</button>
        </div>
      </fieldset>
    </div>
    <fieldset v-if="choose">
      <legend>Специальность</legend>
      <div class="stc-seg stc-seg--wide">
        <button v-for="s in stcSpecs" :key="s.id" type="button" :aria-pressed="pick.spec === s.id" @click="pick.spec = s.id">{{ s.short }}</button>
      </div>
    </fieldset>
    <dl class="stc-pick__facts" :class="{ 'is-steady': choose }" aria-live="polite">
      <div>
        <dt>Учиться</dt>
        <dd>{{ spec.term[pick.base].replace(' месяцев', ' мес.') }}</dd>
      </div>
      <div>
        <dt>Стоимость за год</dt>
        <dd>{{ stcMoney(stcPrice[pick.form]) }}</dd>
      </div>
      <div>
        <dt>Набор</dt>
        <dd>{{ places }} {{ stcPlural(places, ['место', 'места', 'мест']) }}</dd>
      </div>
      <div>
        <dt>Испытания</dt>
        <dd>{{ spec.exam }}</dd>
      </div>
    </dl>
    <p class="stc-pick__note">Стоимость и места по приёму 2026/27, на следующий набор уточняйте в комиссии.</p>
  </div>
</template>

<style lang="scss">
.stc-pick {
  display: grid;
  gap: 22px;

  fieldset {
    min-width: 0;
    margin: 0;
    padding: 0;
    border: 0;
  }

  legend {
    padding: 0;
    margin-bottom: 8px;
    font-size: 14px;
    color: var(--stc-mute);
  }

  &__row {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }

  & &__facts {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr) minmax(0, 0.75fr) minmax(0, 1.2fr);
    gap: 16px 24px;
    margin: 6px 0 0;

    dt {
      font-size: 14px;
      color: var(--stc-mute);
    }

    dd {
      max-width: 170px;
      margin: 4px 0 0;
      font-size: 19px;
      font-weight: 500;
      line-height: 1.25;
    }

    // Место под две строки испытаний держим всегда, иначе при смене специальности кнопки ниже прыгают.
    &.is-steady > :last-child dd {
      min-height: 2.5em;
    }
  }

  &__note {
    font-size: 13px;
    color: var(--stc-mute);
  }
}

.stc-seg {
  display: flex;
  gap: 4px;
  padding: 4px;
  border-radius: 999px;
  background: var(--stc-pale);

  button {
    flex: 1 1 0;
    min-width: 0;
    min-height: 46px;
    padding: 0 12px;
    border: 0;
    border-radius: 999px;
    background: none;
    font-size: 16px;
    font-weight: 500;
    white-space: nowrap;
    cursor: pointer;
    transition: background 0.2s, color 0.2s;

    &:hover {
      color: var(--stc-acc);
    }

    &[aria-pressed='true'] {
      background: var(--stc-ink);
      color: var(--stc-bg);
    }
  }

  &--wide button {
    flex: 1 1 auto;
  }
}

@media (max-width: 768px) {
  .stc-pick {
    gap: 18px;

    & &__facts {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  .stc-seg button {
    padding: 0 6px;
    font-size: 15px;
  }
}

@media (max-width: 576px) {
  .stc-pick__row {
    grid-template-columns: minmax(0, 1fr);
  }

  .stc-seg--wide {
    flex-direction: column;
    border-radius: 27px;
  }
}
</style>
