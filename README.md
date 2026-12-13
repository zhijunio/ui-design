# UI Design

<p align="center">
  <img src="assets/readme/hero.svg" alt="ui-design：将产品想法变成可运行的界面原型" width="100%">
</p>

<p align="center">
  <a href="https://github.com/zhijunio/ui-design/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/zhijunio/ui-design?style=flat-square&amp;color=4f63d8&amp;label=stars"></a>
  <a href="https://github.com/zhijunio/ui-design/blob/main/LICENSE"><img alt="License" src="https://img.shields.io/github/license/zhijunio/ui-design?style=flat-square&amp;color=65708b"></a>
  <img alt="Codex skill" src="https://img.shields.io/badge/Codex-skill-7755cc?style=flat-square">
  <a href="https://github.com/zhijunio/ui-design/commits/main"><img alt="Last commit" src="https://img.shields.io/github/last-commit/zhijunio/ui-design?style=flat-square&amp;color=65708b"></a>
</p>

<br>

面向 Codex 等编码代理的产品界面设计技能：把产品想法整理成可运行、可检查、可讨论的前端原型。适用于探索或评审界面、页面集合、落地页和交互流程。

本技能将原型视作小型前端项目，而不是静态效果图。除非用户明确要求在现有应用中实现，否则新探索应放在独立的原型目录中。

## 适用场景

- 探索一个新产品概念或比较不同的界面方向。
- 为应用、仪表盘、落地页或多步骤流程制作可交互原型。
- 在进入正式开发前检查信息层级、页面关系和关键状态。
- 阅读现有应用的设计系统并按其约定延伸界面。

如果任务是直接修改现有生产界面，应在该应用内工作，沿用其框架、架构和设计系统；不要额外创建平行原型。

## 开始使用

将本目录作为代理可读取的技能目录使用，并确保入口文件 `SKILL.md` 与 `references/` 一起保留。调用技能时，提供目标用户、主要任务、平台、所需页面、视觉参考和约束；缺失的信息可由代理先列出假设，再继续制作。

示例请求：

> 用 ui-design 为小型咖啡店店长设计一个桌面端库存补货原型。需要库存筛选、调整补货数量和创建本地采购草稿；不要连接真实服务。

## 工作流程

技能会按项目情况完成以下工作：

1. 明确用户、目标、主要任务、平台、保真度和范围。
2. 检查项目已有的 `DESIGN.md`、设计资产和框架约定；据此确定视觉方向。
3. 规划页面、对象、数据和主要交互路径。
4. 使用合适的前端框架实现最小但可信的原型，并标明本地模拟行为。
5. 在目标尺寸下预览实际页面，检查布局、内容、交互和窄屏表现。
6. 交付原型位置、运行方式、可交互流程，以及模拟和未覆盖的部分。

面向读者的详细流程见[UI 设计工作流](docs/workflow.md)。

没有指定设备或输出尺寸时，技能会按产品类型选取初始画布，例如桌面仪表盘 1440 × 900、手机页面 390 × 844、落地页 1440 × 2400。明确指定的尺寸和项目约定优先。

## 仓库内容

| 路径 | 内容 |
| --- | --- |
| `SKILL.md` | 技能入口、设计判断、实现流程和交付要求 |
| `references/` | 视觉方向、交互、Next.js、质量检查，以及颜色、排版、文案和常见页面参考 |
| `examples/ingredient-table/` | 无构建依赖的手机端食材与菜谱交互原型 |
| `examples/cafe-stock-admin/` | Next.js 桌面库存管理原型，包含补货草稿和供应商页面 |
| `LICENSE` | Apache License 2.0 |

两个案例都附有 `CASE.md`，记录任务定义、设计方向、交互计划和模拟范围；各自的 README 说明运行方法。

## 查看案例

### 有料：手机端食材管理

打开 [`examples/ingredient-table/index.html`](examples/ingredient-table/index.html) 即可查看，无需安装依赖。建议使用 390 × 844 视口。案例包含食材、菜谱和购物清单之间的本地交互。

### 豆仓：门店库存管理

在 `examples/cafe-stock-admin/` 目录运行：

```sh
npm install
npm run dev
```

按该示例的 README 查看地址和页面说明。案例使用 Next.js App Router，展示库存筛选、补货审核和本地草稿流程。

## 参考资料

按任务需要阅读 `references/` 中的细化指南：

- [`visual-direction.md`](references/visual-direction.md)：确立视觉方向并避免模板化界面。
- [`interaction.md`](references/interaction.md)：设计诚实的本地交互和多页面流程。
- [`nextjs.md`](references/nextjs.md)：在 Next.js 中搭建原型。
- [`quality.md`](references/quality.md)：交付前检查渲染、内容、可访问性和行为。
- [`taste/`](references/taste/)：应用页面、色彩、排版、文案、留白、材质与图表等参考。
- [`taste/UPSTREAM.md`](references/taste/UPSTREAM.md)：参考资料的来源映射、同步说明和许可信息。

## 许可

本仓库依据 [Apache License 2.0](LICENSE) 发布。第三方设计参考和案例素材的来源与说明见相应参考文件及案例文档。
