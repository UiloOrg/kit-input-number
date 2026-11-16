<script setup lang="ts">
import { ref } from 'vue';

import { UStepper } from '@uilo/kit-stepper';

const price = ref(1.5);
</script>

<template>
  <div class="example-row">
    <UStepper v-model="price" :step="0.5" :precision="1" :min="0" :max="99" />
    <UStepper :model-value="3" disabled />
    <UStepper :model-value="3" readonly />
    <UStepper :model-value="3" controls />
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}
</style>
