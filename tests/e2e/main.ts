import { createApp } from 'vue';

import '../../../../commons/tokens/src/styles/tokens.css';
import AccessibilityDemo from '../../examples/AccessibilityDemo.vue';
import Demo from '../../examples/FeaturesDemo.vue';

import InputNumberCoverageDemo from './InputNumberCoverageDemo.vue';

if (new URLSearchParams(window.location.search).has('coverage')) {
  createApp(InputNumberCoverageDemo).mount('#app');
} else {
  createApp(Demo).mount('#app');

  const accessibility = document.createElement('div');
  accessibility.id = 'accessibility';
  document.body.appendChild(accessibility);
  createApp(AccessibilityDemo).mount(accessibility);
}
