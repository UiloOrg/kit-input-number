<script setup lang="ts">
import { ref } from 'vue';

import { UInputNumber } from '@uilo/kit-input-number';

const price = ref(1.5);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Overflow limit</h3>
      <UInputNumber v-model="price" :step="0.5" :precision="1" :min="0" :max="99" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Basic value</h3>
      <UInputNumber :model-value="3" disabled />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Step value</h3>
      <UInputNumber :model-value="3" readonly />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Precision value</h3>
      <UInputNumber :model-value="3" controls />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item :deep(.u-input-number) {
  width: 100%;
  min-width: 0;
  max-width: 100%;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
