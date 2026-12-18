# UI Design

<p align="center">
  <img src="assets/readme/hero.svg" alt="UI Design 产品界面技能库" width="100%">
</p>

<p align="center">
  <a href="https://github.com/zhijunio/ui-design/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/zhijunio/ui-design?style=flat-square&amp;color=4f63d8&amp;label=stars"></a>
  <a href="https://github.com/zhijunio/ui-design/blob/main/LICENSE"><img alt="License" src="https://img.shields.io/github/license/zhijunio/ui-design?style=flat-square&amp;color=65708b"></a>
  <img alt="Codex skills" src="https://img.shields.io/badge/Codex-skills-7755cc?style=flat-square">
  <a href="https://github.com/zhijunio/ui-design/commits/main"><img alt="Last commit" src="https://img.shields.io/github/last-commit/zhijunio/ui-design?style=flat-square&amp;color=65708b"></a>
</p>

<br>

面向 Codex 等编码代理的产品界面设计技能库，可用于制作原型、评审界面、整理设计规范和预览组件。

查看[中文工作流指南](docs/workflow.md)，了解如何选择和组合这些技能。

## 技能

| 技能 | 适用场景 | 交付 |
| --- | --- | --- |
| [`ui-design`](skills/ui-design/SKILL.md) | 探索产品概念、比较视觉方向，或为应用、仪表盘、落地页和多步骤流程制作原型 | 可运行的原型、预览方式、交互和模拟范围 |
| [`ui-review`](skills/ui-review/SKILL.md) | 评审已有界面、截图、原型或用户流程 | 按影响排序的问题、截图或复现步骤、改进建议 |
| [`create-design-md`](skills/create-design-md/SKILL.md) | 从已有项目或网站整理设计规范 | 经校验的 `DESIGN.md` |

## 安装

在本仓库根目录列出可安装的技能。

```bash
npx skills add zhijunio/ui-design
```

## 使用示例

> 用 `$ui-design` 为小型咖啡店店长制作桌面库存补货原型。需要筛选库存、调整补货数量和保存本地采购草稿。所有操作使用样例数据。

> 用 `$ui-review` 检查库存页在桌面和窄屏上的筛选、补货和取消流程。给出问题、对应的视口与复现步骤，以及改进建议。只做评审。

> 用 `$create-design-md` 根据现有库存后台的组件和样式令牌整理 `DESIGN.md`。

## 来源和许可

- 原创内容采用 [Apache License 2.0](LICENSE)。
- `ui-design` 改编自 [Open Vetta 的 vetta-ui-design](https://github.com/openvetta/open-vetta/tree/dev/packages/plugins/presets/vetta-ui-design/agent/skills/vetta-ui-design)，并包含 taste-skill 的应用屏幕指南及 Hallmark 参考。来源、版本和许可见 [上游说明](skills/ui-design/references/taste/UPSTREAM.md)。
- `create-design-md` 来自 [ibelick/skills](https://github.com/ibelick/skills)，采用上游 MIT 许可。
- `ui-review` 参考 `improve-ui` 和 `fixing-accessibility` 的取证及无障碍规则，许可见 [ui-review 许可文件](skills/ui-review/LICENSE.ibelick)。
