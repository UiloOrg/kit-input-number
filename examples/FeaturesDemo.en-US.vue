<script setup lang="ts">
import { ref } from 'vue';

import { UInputNumber } from '@uilo/kit-input-number';

const quantity = ref(1);
const stepped = ref(10);
const strict = ref(0);
const price = ref(1.5);
const bounded = ref(5);
const right = ref(2);
const cleared = ref<number | null>(5);
const unit = ref(3);
</script>

<template>
  <div class="demo-list">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic</h3>
      <p class="demo-item__desc">Default step 1 with decrement/increment on both sides.</p>
      <UInputNumber
        id="quantity"
        v-model="quantity"
        name="quantity"
        aria-label="Quantity"
        :max="10"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Custom step</h3>
      <p class="demo-item__desc">Each press changes the value by 5.</p>
      <UInputNumber v-model="stepped" :step="5" :max="100" aria-label="Step 5" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Strict step</h3>
      <p class="demo-item__desc">Only multiples of the step are accepted; 7 becomes 10.</p>
      <UInputNumber v-model="strict" :step="10" step-strictly :max="100" aria-label="Strict step" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Decimal precision</h3>
      <p class="demo-item__desc">Step 0.5 with one decimal place, suitable for prices.</p>
      <UInputNumber
        v-model="price"
        :step="0.5"
        :precision="1"
        :min="0"
        :max="99"
        aria-label="Price"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Bounds</h3>
      <p class="demo-item__desc">Clamped to 1–9; going beyond emits overlimit.</p>
      <UInputNumber v-model="bounded" :min="1" :max="9" aria-label="Range" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Controls on the right</h3>
      <p class="demo-item__desc">controls-position="right" stacks both controls on the right.</p>
      <UInputNumber
        v-model="right"
        controls-position="right"
        :max="20"
        aria-label="Right controls"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Clearable</h3>
      <p class="demo-item__desc">
        A clear button appears when a value exists; clearing applies value-on-clear.
      </p>
      <UInputNumber
        v-model="cleared"
        clearable
        clear-label="Clear quantity"
        placeholder="Clearable"
        value-on-clear="min"
        aria-label="Clear to min"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Suffix slot</h3>
      <p class="demo-item__desc">Insert a unit or an action between the field and the controls.</p>
      <UInputNumber v-model="unit" aria-label="With unit">
        <template #suffix>pcs</template>
      </UInputNumber>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Sizes</h3>
      <p class="demo-item__desc">sm / md / lg map to 30 / 34 / 38px control heights.</p>
      <div class="demo-row">
        <UInputNumber :model-value="3" size="sm" aria-label="Small" />
        <UInputNumber :model-value="3" aria-label="Medium" />
        <UInputNumber :model-value="3" size="lg" aria-label="Large" />
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Hide controls</h3>
      <p class="demo-item__desc">
        Left keeps controls; right uses controls=false and keeps the field only. Arrow keys and
        typing still work.
      </p>
      <div class="demo-row">
        <UInputNumber :model-value="3" aria-label="With controls" />
        <UInputNumber :model-value="3" :controls="false" aria-label="Without controls" />
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Disabled and readonly</h3>
      <p class="demo-item__desc">
        Disabled cannot interact; readonly can focus and copy but not edit.
      </p>
      <div class="demo-row">
        <UInputNumber :model-value="3" disabled aria-label="Disabled" />
        <UInputNumber :model-value="3" readonly aria-label="Readonly" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.demo-list {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: min(100%, var(--uilo-size-320));
}

@media (width < 360px) {
  .demo-list {
    width: 100%;
  }
}

.demo-item {
  display: grid;
  width: 100%;
  min-width: 0;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item :deep(.u-input-number) {
  width: 100%;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-item__desc {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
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
</style>
