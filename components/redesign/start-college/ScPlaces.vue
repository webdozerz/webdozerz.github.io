<script lang="ts" setup>
// Контрольные цифры приёма: у оригинала это картинка
import { stcPath, stcSpecs } from '~/utils/startCollege'
const rows = stcSpecs.flatMap((s) => (['9', '11'] as const).map((b) => ({ s, b, p: s.places[b] })))
const sum = (k: 'day' | 'mixed') => rows.reduce((a, r) => a + r.p[k], 0)
</script>

<template>
  <table class="stc-table stc-places">
    <thead>
      <tr><th>Специальность</th><th>После</th><th>Очно</th><th>Очно-заочно</th></tr>
    </thead>
    <tbody>
      <tr v-for="r in rows" :key="r.s.id + r.b">
        <td><NuxtLink :to="stcPath(`/specialnosty/${r.s.id}`)">{{ r.s.n }}</NuxtLink></td>
        <td>{{ r.b }}&nbsp;класса</td>
        <td>{{ r.p.day }}</td>
        <td>{{ r.p.mixed }}</td>
      </tr>
    </tbody>
    <tfoot>
      <tr><td>Всего</td><td /><td>{{ sum('day') }}</td><td>{{ sum('mixed') }}</td></tr>
    </tfoot>
  </table>
</template>
