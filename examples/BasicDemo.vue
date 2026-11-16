<script setup lang="ts">
import { ref } from 'vue';

import { UStepper } from '@uilo/kit-stepper';

const count = ref(2);
const bounded = ref(5);
</script>

<template>
  <div class="example-row">
    <UStepper v-model="count" :max="10" />
    <UStepper v-model="bounded" :min="1" :max="9" />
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
