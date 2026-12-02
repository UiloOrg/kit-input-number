import type {
  Props as UInputNumberProps,
  Emits as UInputNumberEmits,
  Slots as UInputNumberSlots,
} from './UInputNumber.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UInputNumber?: UiloComponentDefault<UInputNumberProps, UInputNumberEmits, UInputNumberSlots>;
  }
}
