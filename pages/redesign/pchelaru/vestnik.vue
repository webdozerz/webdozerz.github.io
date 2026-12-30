<script lang="ts" setup>
import { KL_ORIG, klVestnik } from '~/utils/pchelaru'

useSeoMeta({ title: 'Вестник практического пчеловодства | Концепт редизайна' })
</script>

<template>
  <div class="kl-wrap kl-page">
    <div class="kl-page__head">
      <h1 class="kl-h1">Вестник практического пчеловодства</h1>
      <p class="kl-lead">Интернет-журнал в PDF, бесплатно.</p>
    </div>
    <ul class="kl-rows">
      <li v-for="v in klVestnik" :key="v.f"><a :href="`${KL_ORIG}f/${v.f}`" target="_blank" rel="noopener"><span>Вестник {{ v.n }}</span><b>PDF</b></a></li>
    </ul>
    <p class="kl-lead kl-sec">Чтобы получать номера почтой, напишите о своём желании на <a href="mailto:VestnikPchel@gmail.com" class="kl-link">VestnikPchel@gmail.com</a>. Рассылка бесплатная.</p>
  </div>
</template>
