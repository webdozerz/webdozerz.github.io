<script lang="ts" setup>
import { stcFormName, stcPath, stcSpecs, stcStaff, stcSveden } from '~/utils/startCollege'
import ScDocs from '~/components/redesign/start-college/ScDocs.vue'
import ScPlaces from '~/components/redesign/start-college/ScPlaces.vue'

const route = useRoute()
const s = computed(() => stcSveden.find((x) => x.id === (route.params.id || 'osnovnye')))
if (!s.value) throw createError({ statusCode: 404, statusMessage: 'Такого раздела нет' })
const go = (e: Event) => navigateTo(stcPath(`/sveden/${(e.target as HTMLSelectElement).value}`))
useSeoMeta({ title: () => `${s.value?.n} — СтАрт-Колледж | Концепт редизайна` })
</script>

<template>
  <div v-if="s" class="stc-wrap stc-page">
    <p class="stc-sved__h">Сведения об образовательной организации</p>
    <div class="stc-side stc-sved">
      <label class="stc-sved__pick">
        <span>Раздел</span>
        <select :value="s.id" @change="go">
          <option v-for="x in stcSveden" :key="x.id" :value="x.id">{{ x.n }}</option>
        </select>
      </label>
      <nav class="stc-side__nav" aria-label="Сведения об образовательной организации">
        <NuxtLink v-for="x in stcSveden" :key="x.id" :to="stcPath(`/sveden/${x.id}`)" :class="{ 'is-on': x.id === s.id }">{{ x.n }}</NuxtLink>
      </nav>
      <div class="stc-side__body">
        <h1 class="stc-h2">{{ s.n }}</h1>
        <div v-if="s.text" class="stc-text"><p v-for="t in s.text" :key="t">{{ t }}</p></div>
        <dl v-if="s.rows" class="stc-rows">
          <div v-for="r in s.rows" :key="r[0]"><dt>{{ r[0] }}</dt><dd>{{ r[1] }}</dd></div>
        </dl>
        <template v-if="s.kind === 'edu'">
          <p class="stc-text">Образовательные программы, реализуемые в 2026/2027 учебном году. Формы обучения: {{ stcFormName.day.toLowerCase() }} и {{ stcFormName.mixed.toLowerCase() }}, с применением дистанционных технологий.</p>
          <div v-for="x in stcSpecs" :key="x.id">
            <h2 class="stc-h3">{{ x.code }} {{ x.n }}</h2>
            <p class="stc-sved__term">После 9 класса {{ x.term['9'] }}, после 11 класса {{ x.term['11'] }}. {{ x.who }}.</p>
            <ScDocs :items="x.docs" />
          </div>
          <p class="stc-sved__more"><NuxtLink :to="stcPath('/kursy')" class="stc-link">Программы дополнительного образования</NuxtLink></p>
        </template>
        <div v-if="s.kind === 'staff'" class="stc-staff">
          <article v-for="p in stcStaff" :key="p.n">
            <h2 class="stc-h3">{{ p.n }}</h2>
            <dl>
              <div><dt>Преподаёт</dt><dd>{{ p.sub }}</dd></div>
              <div><dt>Образование</dt><dd>{{ p.edu }}</dd></div>
              <div><dt>Опыт работы</dt><dd>{{ p.exp }}</dd></div>
              <div><dt>Специальности</dt><dd>Реклама, ИЗО и черчение</dd></div>
            </dl>
          </article>
        </div>
        <ScPlaces v-if="s.kind === 'places'" class="stc-sved__places" />
        <template v-for="(g, i) in s.docs" :key="i">
          <h2 v-if="g.h" class="stc-h3">{{ g.h }}</h2>
          <ScDocs :items="g.items" :class="{ 'stc-sved__docs': !g.h }" />
        </template>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.stc {
  .stc-sved {
    margin-top: 32px;

    &__h {
      color: var(--stc-mute);
    }

    /* 14 разделов с длинными названиями: на телефоне списком, а не лентой */
    &__pick {
      position: relative;
      display: none;
      color: #17192a;

      span {
        position: absolute;
        top: 9px;
        left: 20px;
        font-size: 12px;
        color: #5b6072;
      }

      select {
        width: 100%;
        height: 60px;
        padding: 20px 48px 4px 20px;
        border: 1px solid #c9cedd;
        border-radius: 20px;
        background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2317192a' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9.5l6 6 6-6'/%3E%3C/svg%3E") no-repeat right 18px center / 22px;
        color: inherit;
        font: inherit;
        text-overflow: ellipsis;
        appearance: none;
      }
    }

    p.stc-sved__term {
      margin-bottom: 16px;
    }

    p.stc-sved__more {
      margin-top: 32px;
    }

    .stc-sved__places,
    ul.stc-sved__docs {
      margin-top: 36px;
    }
  }

  .stc-staff {
    article {
      padding: 28px 0;
      border-top: 1px solid var(--stc-line);
    }

    .stc-h3.stc-h3 {
      margin: 0 0 14px;
    }

    dl > div {
      display: grid;
      grid-template-columns: 150px minmax(0, 1fr);
      gap: 16px;
      padding: 4px 0;
    }

    dt {
      color: var(--stc-mute);
    }
  }
}

@media (max-width: 989px) {
  .stc .stc-sved {
    .stc-side__nav {
      display: none;
    }

    .stc-sved__pick {
      display: block;
    }
  }
}

@media (max-width: 768px) {
  .stc .stc-staff dl > div {
    grid-template-columns: 112px minmax(0, 1fr);
  }
}
</style>
