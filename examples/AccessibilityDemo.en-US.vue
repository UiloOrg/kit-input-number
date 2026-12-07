<script setup lang="ts">
import { ULabel } from '@uilo/kit-label';
import { ref } from 'vue';

import { UInputNumber } from '@uilo/kit-input-number';

const amount = ref(128.5);
const invalid = ref(0);
const start = ref(3);
const center = ref(3);
const end = ref(3);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Prefix and end alignment</h3>
      <UInputNumber
        v-model="amount"
        :step="0.5"
        :precision="2"
        :max="9999"
        align="end"
        aria-label="Amount"
        increase-label="Increase amount"
        decrease-label="Decrease amount"
      >
        <template #prefix>¥</template>
      </UInputNumber>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Validation and description</h3>
      <ULabel id="number-label" html-for="number-field" text="Quantity" />
      <UInputNumber
        id="number-field"
        v-model="invalid"
        name="quantity"
        required
        invalid
        aria-labelledby="number-label"
        aria-describedby="number-hint"
      />
      <p id="number-hint" class="demo-hint">Quantity must be between 0 and 100.</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Alignment</h3>
      <div class="demo-row">
        <UInputNumber v-model="start" align="start" inputmode="numeric" aria-label="Start" />
        <UInputNumber v-model="center" align="center" aria-label="Center" />
        <UInputNumber v-model="end" align="end" aria-label="End" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: var(--uilo-size-420);
}

.demo :deep(.u-input-number) {
  width: 100%;
  min-width: 0;
  max-width: 100%;
}

.demo-item {
  display: grid;
  width: 100%;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-row {
  display: flex;
  width: 100%;
  min-width: 0;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}

.demo-row :deep(.u-input-number) {
  min-width: 0;
  max-width: 100%;
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
