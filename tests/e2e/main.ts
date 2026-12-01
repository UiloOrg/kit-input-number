import '../../../../commons/tokens/src/styles/tokens.css';
import { createApp } from 'vue';

import AccessibilityDemo from '../../examples/AccessibilityDemo.vue';
import Demo from '../../examples/FeaturesDemo.vue';

createApp(Demo).mount('#app');

const accessibility = document.createElement('div');
accessibility.id = 'accessibility';
document.body.appendChild(accessibility);
createApp(AccessibilityDemo).mount(accessibility);
