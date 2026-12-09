# 豆仓 · 门店库存管理

桌面端咖啡店库存与采购管理原型，基于 `ui-design` 技能构建。使用 Next.js App Router、React、Tailwind CSS v4 与 shadcn/ui 的 Base UI 组件。

## 运行

在该目录运行：

```sh
npm install
npm run dev
```

然后访问 `http://127.0.0.1:4174/`。建议用 1440 × 900 视口查看；较窄窗口会折叠导航并保留表格横向滚动。

## 页面

- `/`：库存状态、原料详情、补货数量审核与草稿创建。
- `/orders`：查看当前浏览器会话中创建的补货草稿。
- `/suppliers`：查看供应商的配送、起订与联系信息。

## 主流程

库存 → 保持或修改低库存选择 → 审核补货量与供应商 → 创建本地采购草稿 → 在补货单页查看。

搜索、状态筛选、行详情、供应商页面、数量编辑、清空选择和草稿创建均可交互。复选框与审核弹窗使用 shadcn Base UI；创建的是 React 会话内的本地草稿，不会发送真实采购请求，刷新页面会重置样例数据。

## 设计参考与数据

设计方向参考 VoltAgent 收录的 [Shopify DESIGN.md](https://raw.githubusercontent.com/VoltAgent/awesome-design-md/main/design-md/shopify/DESIGN.md)，只抽取交易页面的浅色画布、绿色状态与圆角控件思路。没有复制 Shopify 品牌资产。原料与供应商位于 `data/inventory.js`，表格状态、补货数量和小计均从同一份数据计算。
