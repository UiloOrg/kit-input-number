<script setup lang="ts">
import { ref } from 'vue';

import { UInputNumber } from '@uilo/kit-input-number';

const strict = ref(7);
const clearMax = ref(5);
const clearNumber = ref(5);
const disabled = ref(3);
</script>

<template>
  <section id="input-number-coverage" class="coverage-stack">
    <div id="cov-strict">
      <UInputNumber
        v-model="strict"
        :step="10"
        step-strictly
        :max="100"
        aria-label="严格步长覆盖"
        increase-label="严格增加"
        decrease-label="严格减少"
      />
    </div>
    <div id="cov-clear-max">
      <UInputNumber
        v-model="clearMax"
        clearable
        :min="1"
        :max="9"
        value-on-clear="max"
        clear-label="清空取最大"
        aria-label="清空最大值"
      />
    </div>
    <div id="cov-clear-number">
      <UInputNumber
        v-model="clearNumber"
        clearable
        :value-on-clear="3"
        clear-label="清空取三"
        aria-label="清空数值"
      />
    </div>
    <div id="cov-null-inc">
      <UInputNumber
        :model-value="null"
        :min="2"
        :max="10"
        aria-label="空值增加"
        increase-label="空值增加按钮"
        decrease-label="空值减少按钮"
      />
    </div>
    <div id="cov-null-dec">
      <UInputNumber
        :model-value="null"
        :min="2"
        :max="10"
        aria-label="空值减少"
        increase-label="空值减少组增加"
        decrease-label="空值减少组减少"
      />
    </div>
    <div id="cov-empty">
      <UInputNumber :model-value="null" aria-label="空值输入" />
    </div>
    <div id="cov-disabled">
      <UInputNumber
        v-model="disabled"
        disabled
        aria-label="禁用覆盖"
        increase-label="禁用增加"
        decrease-label="禁用减少"
      />
    </div>
  </section>
</template>

<style scoped>
.coverage-stack {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-320);
}
</style>
