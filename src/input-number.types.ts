/** 数字输入框尺寸档位。 */
export type InputNumberSize = 'sm' | 'md' | 'lg';

/** 增减按钮位置：两侧（默认）或输入框右侧堆叠。 */
export type InputNumberControlsPosition = 'both' | 'right';

/** 清空输入时回填的值。 */
export type InputNumberValueOnClear = number | 'min' | 'max' | null;

/** 数字输入框属性。 */
export interface Props {
  /**
   * 当前值；null 表示空值。
   * @default 0
   * @en Current value; null means empty.
   */
  modelValue?: number | null;
  /**
   * 最小值。
   * @default 0
   * @en Minimum value.
   */
  min?: number;
  /**
   * 最大值。
   * @default 100
   * @en Maximum value.
   */
  max?: number;
  /**
   * 每次增减的步长。
   * @default 1
   * @en Increment step.
   */
  step?: number;
  /**
   * 只允许 step 的整数倍。
   * @default false
   * @en Only allow multiples of step.
   */
  stepStrictly?: boolean;
  /**
   * 小数位数；未指定时按 step 推导。
   * @en Decimal precision; derived from step when omitted.
   */
  precision?: number;
  /**
   * 是否禁用。
   * @default false
   * @en Disabled state.
   */
  disabled?: boolean;
  /**
   * 是否只读。
   * @default false
   * @en Readonly state.
   */
  readonly?: boolean;
  /**
   * 有值时显示清空按钮，清空按 valueOnClear 回填。
   * @default false
   * @en Show a clear button when a value is present; clearing applies valueOnClear.
   */
  clearable?: boolean;
  /**
   * 清空按钮的无障碍名称。
   * @default 内置“清除”（随 locale）
   * @en Accessible name for the clear button; defaults to the current locale label.
   */
  clearLabel?: string;
  /**
   * 尺寸档位；未传入时跟随全局配置，未配置回退 md。
   * @default 'md'
   * @en Size token; falls back to the global config, then md.
   */
  size?: InputNumberSize;
  /**
   * 是否显示增减按钮。
   * @default true
   * @en Show increment and decrement controls.
   */
  controls?: boolean;
  /**
   * 增减按钮位置。
   * @default 'both'
   * @en Position of the increment/decrement controls.
   */
  controlsPosition?: InputNumberControlsPosition;
  /** 空值时的占位文本。 */
  placeholder?: string;
  /**
   * 清空输入时回填的值；null 表示保持为空。
   * @default null
   * @en Value to restore when cleared; null keeps it empty.
   */
  valueOnClear?: InputNumberValueOnClear;
  /** 原生 id，用于 label 关联。 */
  id?: string;
  /** 原生 name，用于表单提交。 */
  name?: string;
  /** 输入框的无障碍名称。 */
  ariaLabel?: string;
  /**
   * 增加按钮的可访问名称。
   * @default '增加'
   * @en Accessible name of the increase control.
   */
  increaseLabel?: string;
  /**
   * 减少按钮的可访问名称。
   * @default '减少'
   * @en Accessible name of the decrease control.
   */
  decreaseLabel?: string;
}

/** 数字输入框事件。 */
export interface Emits {
  /** 值变化；null 表示空值。 */
  'update:modelValue': [value: number | null];
  /** 值变化（与 update 同时触发）。 */
  change: [value: number | null];
  /** 达到上/下边界。 */
  overlimit: [direction: 'min' | 'max'];
  /** 获得焦点。 */
  focus: [event: FocusEvent];
  /** 失去焦点。 */
  blur: [event: FocusEvent];
}

/** 数字输入框插槽。 */
export interface Slots {
  /**
   * 输入框与增减按钮之间的内容，例如单位或操作按钮。
   * @en Content between the field and the controls, e.g. a unit or an action.
   */
  suffix: () => unknown;
}
