# @uilo/kit-input-number — 组件子项目规则

> 共用规则：`docs/agents/AGENTS.md`；本文件只写差异。

## 差异

- 值必须经 `min/max/step/precision` 归一化后再发出；越界只发 `overlimit`，不得写出界值。
- `role="spinbutton"`、`aria-valuemin/max/now` 与上下方向键必须可用；禁用/只读时不得变更。
