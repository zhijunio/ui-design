export const inventoryItems = [
  {
    id: "espresso-blend",
    name: "深烘拼配豆",
    category: "咖啡豆",
    detail: "2 号仓 · 开封于 12 月 6 日",
    stock: 3.2,
    reorderPoint: 5,
    targetStock: 8,
    unit: "kg",
    step: 0.5,
    unitPrice: 145,
    supplierId: "south-bank",
    supplier: "南岸烘焙",
    daysToExpiry: 62,
    lastReceived: "12 月 06 日",
    note: "本周意式出品量较高，建议补至 8 kg。",
  },
  {
    id: "oat-milk",
    name: "燕麦奶",
    category: "乳品",
    detail: "冷藏柜 A · 12 盒 / 箱",
    stock: 8,
    reorderPoint: 12,
    targetStock: 24,
    unit: "盒",
    step: 1,
    unitPrice: 17,
    supplierId: "bridge-dairy",
    supplier: "桥边乳品",
    daysToExpiry: 21,
    lastReceived: "12 月 08 日",
    note: "当前库存低于两天的常用量。",
  },
  {
    id: "vanilla-syrup",
    name: "香草糖浆",
    category: "糖浆与酱料",
    detail: "吧台下层 · 700 ml / 瓶",
    stock: 1.4,
    reorderPoint: 2,
    targetStock: 4,
    unit: "瓶",
    step: 0.5,
    unitPrice: 58,
    supplierId: "island-foods",
    supplier: "岛屿食材",
    daysToExpiry: 124,
    lastReceived: "11 月 29 日",
    note: "圣诞菜单仍会使用香草风味。",
  },
  {
    id: "hot-cups",
    name: "12 oz 热饮杯",
    category: "包装耗材",
    detail: "后仓 · 50 个 / 包",
    stock: 4,
    reorderPoint: 6,
    targetStock: 12,
    unit: "包",
    step: 1,
    unitPrice: 48,
    supplierId: "paper-room",
    supplier: "纸间包装",
    daysToExpiry: null,
    lastReceived: "12 月 02 日",
    note: "周末外带杯用量会上升。",
  },
  {
    id: "cold-brew-filters",
    name: "冷萃滤纸",
    category: "吧台耗材",
    detail: "后仓 · 100 张 / 盒",
    stock: 0,
    reorderPoint: 2,
    targetStock: 5,
    unit: "盒",
    step: 1,
    unitPrice: 36,
    supplierId: "paper-room",
    supplier: "纸间包装",
    daysToExpiry: null,
    lastReceived: "11 月 30 日",
    note: "冷萃备料前需要补足滤纸。",
  },
  {
    id: "whole-milk",
    name: "全脂鲜奶",
    category: "乳品",
    detail: "冷藏柜 A · 1 L / 瓶",
    stock: 18,
    reorderPoint: 12,
    targetStock: 24,
    unit: "L",
    step: 1,
    unitPrice: 13,
    supplierId: "bridge-dairy",
    supplier: "桥边乳品",
    daysToExpiry: 3,
    lastReceived: "12 月 08 日",
    note: "有一批鲜奶将在 3 天内到期，先用旧批次。",
  },
  {
    id: "decaf-beans",
    name: "低因拼配豆",
    category: "咖啡豆",
    detail: "2 号仓 · 密封保存",
    stock: 6,
    reorderPoint: 4,
    targetStock: 8,
    unit: "kg",
    step: 0.5,
    unitPrice: 162,
    supplierId: "south-bank",
    supplier: "南岸烘焙",
    daysToExpiry: 74,
    lastReceived: "12 月 01 日",
    note: "现有量在补货线以上。",
  },
  {
    id: "cocoa",
    name: "可可粉",
    category: "糖浆与酱料",
    detail: "吧台下层 · 1 kg / 袋",
    stock: 3.5,
    reorderPoint: 2,
    targetStock: 4,
    unit: "袋",
    step: 1,
    unitPrice: 54,
    supplierId: "island-foods",
    supplier: "岛屿食材",
    daysToExpiry: 145,
    lastReceived: "12 月 04 日",
    note: "库存充足。",
  },
];

export const suppliers = [
  { id: "south-bank", name: "南岸烘焙", category: "咖啡豆", leadTime: "次日送达", orderMinimum: 600, contact: "周师傅 · 138 0168 3021", delivery: "周一至周六 · 08:00–11:00" },
  { id: "bridge-dairy", name: "桥边乳品", category: "乳品", leadTime: "每日配送", orderMinimum: 300, contact: "桥边配送 · 021 6208 1430", delivery: "每日 · 07:00–10:00" },
  { id: "island-foods", name: "岛屿食材", category: "糖浆与干货", leadTime: "2 天", orderMinimum: 500, contact: "林小姐 · 139 1770 6824", delivery: "周二、周四、周六" },
  { id: "paper-room", name: "纸间包装", category: "包装与耗材", leadTime: "2 天", orderMinimum: 400, contact: "纸间客服 · 400 820 5720", delivery: "周一至周五 · 09:00–16:00" },
];

export const initialSelectedIds = inventoryItems
  .filter((item) => item.stock < item.reorderPoint)
  .map((item) => item.id);

export const getStockStatus = (item) => {
  if (item.stock < item.reorderPoint) return "low";
  if (item.daysToExpiry !== null && item.daysToExpiry <= 5) return "expiring";
  return "healthy";
};

export const getSuggestedQuantity = (item) => {
  const quantity = Math.max(0, item.targetStock - item.stock);
  return Math.ceil(quantity / item.step) * item.step;
};

export const formatQuantity = (value, unit) => {
  const formatted = Number.isInteger(value) ? String(value) : value.toFixed(1).replace(/\.0$/, "");
  return `${formatted} ${unit}`;
};

export const formatMoney = (value) =>
  new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    maximumFractionDigits: 0,
  }).format(value);

export const replenishmentCount = inventoryItems.filter(
  (item) => getStockStatus(item) === "low",
).length;

export const expiringCount = inventoryItems.filter(
  (item) => getStockStatus(item) === "expiring",
).length;
