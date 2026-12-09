"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  expiringCount,
  formatMoney,
  formatQuantity,
  getStockStatus,
  getSuggestedQuantity,
  initialSelectedIds,
  inventoryItems,
  replenishmentCount,
} from "../data/inventory";
import { useWorkspace } from "./WorkspaceShell";

const filters = [
  { id: "all", label: "全部原料" },
  { id: "low", label: "需补货" },
  { id: "expiring", label: "临期" },
  { id: "healthy", label: "充足" },
];

function Icon({ name, size = 16 }) {
  const paths = {
    search: <><circle cx="10.8" cy="10.8" r="6.3" /><path d="m16 16 4 4" /></>,
    filter: <><path d="M4 6h16M7 12h10m-7 6h4" /></>,
    arrow: <><path d="M5 12h13m-5-5 5 5-5 5" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    cart: <><path d="M3 4h2l2.2 11.3a2 2 0 0 0 2 1.7h7.6a2 2 0 0 0 1.9-1.4L21 8H6" /><circle cx="10" cy="20" r="1" /><circle cx="17" cy="20" r="1" /></>,
    check: <><path d="m5 12 4.3 4.3L19 6.8" /></>,
    clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3.2 2" /></>,
    dot: <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none" />,
    chevron: <><path d="m9 18 6-6-6-6" /></>,
    store: <><path d="M4 10v10h16V10M3 10l2-6h14l2 6" /><path d="M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M9 20v-6h6v6" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"><g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</g></svg>;
}

function getCount(status) {
  return inventoryItems.filter((item) => status === "all" || getStockStatus(item) === status).length;
}

function StockMeter({ item }) {
  const status = getStockStatus(item);
  const width = Math.min(100, (item.stock / item.targetStock) * 100);
  const threshold = Math.min(100, (item.reorderPoint / item.targetStock) * 100);
  return (
    <div className="stock-cell">
      <div className="stock-quantity"><strong>{formatQuantity(item.stock, item.unit)}</strong><span>/ {formatQuantity(item.targetStock, item.unit)}</span></div>
      <div className={`stock-meter ${status}`} role="img" aria-label={`当前 ${formatQuantity(item.stock, item.unit)}，目标 ${formatQuantity(item.targetStock, item.unit)}，补货线 ${formatQuantity(item.reorderPoint, item.unit)}`}>
        <i style={{ width: `${width}%` }} /><b style={{ left: `${threshold}%` }} />
      </div>
      <span className="stock-threshold">补货线 {formatQuantity(item.reorderPoint, item.unit)}</span>
    </div>
  );
}

function Status({ item }) {
  const status = getStockStatus(item);
  if (status === "low") return <span className="status-pill low"><i />低于补货线</span>;
  if (status === "expiring") return <span className="status-pill expiring"><i />3 天内临期</span>;
  return <span className="status-pill healthy"><i />库存充足</span>;
}

export default function InventoryDashboard() {
  const router = useRouter();
  const { createOrder } = useWorkspace();
  const [filter, setFilter] = useState("low");
  const [query, setQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState(initialSelectedIds);
  const [quantities, setQuantities] = useState({});
  const [detail, setDetail] = useState(null);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [toast, setToast] = useState("");

  const visibleItems = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("zh-CN");
    return inventoryItems.filter((item) => {
      const statusMatch = filter === "all" || getStockStatus(item) === filter;
      const queryMatch = !normalized || [item.name, item.category, item.supplier, item.detail]
        .some((value) => value.toLocaleLowerCase("zh-CN").includes(normalized));
      return statusMatch && queryMatch;
    });
  }, [filter, query]);

  const selectedItems = useMemo(() => inventoryItems.filter((item) => selectedIds.includes(item.id)), [selectedIds]);
  const orderTotal = useMemo(() => selectedItems.reduce((sum, item) => {
    const quantity = quantities[item.id] ?? getSuggestedQuantity(item);
    return sum + quantity * item.unitPrice;
  }, 0), [selectedItems, quantities]);
  const supplierCount = new Set(selectedItems.map((item) => item.supplierId)).size;

  function showToast(message) {
    setToast(message);
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => setToast(""), 2600);
  }

  function toggleSelected(id) {
    setSelectedIds((current) => current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id]);
  }

  function selectVisible() {
    const visibleIds = visibleItems.map((item) => item.id);
    const allSelected = visibleIds.every((id) => selectedIds.includes(id));
    setSelectedIds((current) => allSelected
      ? current.filter((id) => !visibleIds.includes(id))
      : [...new Set([...current, ...visibleIds])]);
  }

  function setQuantity(item, nextValue) {
    const next = Math.max(item.step, Math.round(Number(nextValue) / item.step) * item.step);
    setQuantities((current) => ({ ...current, [item.id]: next }));
  }

  function reviewOrder() {
    if (!selectedItems.length) {
      showToast("先选中需要采购的原料");
      return;
    }
    setReviewOpen(true);
  }

  function createDraft() {
    const items = selectedItems.map((item) => ({
      id: item.id,
      name: item.name,
      quantity: quantities[item.id] ?? getSuggestedQuantity(item),
      unit: item.unit,
      unitPrice: item.unitPrice,
      supplier: item.supplier,
      supplierId: item.supplierId,
    }));
    createOrder(items);
    setReviewOpen(false);
    setSelectedIds([]);
    showToast("补货草稿已创建，尚未发送给供应商");
    router.push("/orders");
  }

  const expiringItem = inventoryItems.find((item) => getStockStatus(item) === "expiring");

  return (
    <div className="page-view inventory-view">
      <div className="page-heading inventory-heading">
        <div><div className="page-eyebrow">西街店 / 今日盘点</div><h1>库存</h1><p>5 种原料低于补货线；{expiringItem?.name} 还有 3 天到期，先用旧批次。</p></div>
        <div className="heading-actions"><Button className="button secondary-button" variant="outline" type="button" onClick={() => { setSelectedIds([]); setQuantities({}); showToast("补货选择已清空"); }}>清空选择</Button><Button className="button primary-button" type="button" onClick={reviewOrder}><Icon name="cart" size={16} />审核补货 <span className="button-count">{selectedItems.length}</span></Button></div>
      </div>

      <div className="summary-strip" aria-label="库存摘要">
        <div className="summary-lead"><span>低于补货线</span><strong>{replenishmentCount}<small> 种</small></strong></div>
        <div className="summary-divider" />
        <div className="summary-item"><span>即将临期</span><strong>{expiringCount}<small> 种</small></strong></div>
        <div className="summary-divider" />
        <div className="summary-item"><span>建议补货金额</span><strong>{formatMoney(inventoryItems.filter((item) => getStockStatus(item) === "low").reduce((sum, item) => sum + getSuggestedQuantity(item) * item.unitPrice, 0))}</strong></div>
        <div className="summary-note"><i />数量按目标库存计算</div>
      </div>

      <div className="inventory-layout">
        <section className="table-panel" aria-labelledby="inventory-table-title">
          <div className="table-toolbar">
            <div className="filter-tabs" role="tablist" aria-label="库存状态">
              {filters.map((item) => <button className={`filter-tab ${filter === item.id ? "is-active" : ""}`} key={item.id} type="button" role="tab" aria-selected={filter === item.id} onClick={() => setFilter(item.id)}>{item.label}<span>{getCount(item.id)}</span></button>)}
            </div>
            <label className="search-field"><Icon name="search" /><span className="sr-only">搜索原料和供应商</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索原料或供应商" /></label>
          </div>
          <div className="table-meta"><h2 id="inventory-table-title">原料清单 <span>{visibleItems.length}</span></h2><button className="quiet-button" type="button" onClick={() => { setQuery(""); setFilter("all"); }}><Icon name="filter" />筛选</button></div>
          <div className="table-scroll">
            <table className="inventory-table">
              <thead><tr><th className="check-column"><Checkbox aria-label="选择当前筛选中的原料" checked={visibleItems.length > 0 && visibleItems.every((item) => selectedIds.includes(item.id))} onCheckedChange={selectVisible} /></th><th>原料</th><th>当前库存</th><th>供应商</th><th className="numeric">单价</th><th>状态</th><th className="action-column"><span className="sr-only">操作</span></th></tr></thead>
              <tbody>
                {visibleItems.map((item) => <tr className={detail?.id === item.id ? "row-selected" : ""} key={item.id}>
                  <td className="check-column"><Checkbox aria-label={`选择${item.name}`} checked={selectedIds.includes(item.id)} onCheckedChange={() => toggleSelected(item.id)} /></td>
                  <td className="ingredient-name"><button type="button" onClick={() => setDetail(item)}>{item.name}</button><span>{item.category} · {item.detail}</span></td>
                  <td><StockMeter item={item} /></td>
                  <td className="supplier-name">{item.supplier}</td>
                  <td className="numeric price-cell">{formatMoney(item.unitPrice)}<span> / {item.unit}</span></td>
                  <td><Status item={item} /></td>
                  <td className="action-column"><button className="row-action" type="button" aria-label={`查看${item.name}详情`} onClick={() => setDetail(item)}><Icon name="chevron" size={16} /></button></td>
                </tr>)}
                {!visibleItems.length && <tr><td className="no-results" colSpan={7}><strong>没有匹配的原料</strong><span>试试其他名称，或切换库存状态。</span><button className="text-button" type="button" onClick={() => { setQuery(""); setFilter("all"); }}>显示全部原料</button></td></tr>}
              </tbody>
            </table>
          </div>
          <div className="table-footer"><span>显示 {visibleItems.length} 项 · 共 {inventoryItems.length} 种原料</span><span>最后盘点 08:42</span></div>
        </section>

        <aside className="draft-panel" aria-labelledby="draft-title">
          <div className="draft-heading"><div><p className="panel-eyebrow">下一步</p><h2 id="draft-title">补货草稿</h2></div><span className="draft-count">{selectedItems.length}</span></div>
          <p className="draft-subtitle">按目标库存建议数量，可在审核时调整。</p>
          <div className="draft-list">
            {selectedItems.length ? selectedItems.map((item) => {
              const quantity = quantities[item.id] ?? getSuggestedQuantity(item);
              return <div className="draft-line" key={item.id}><div className="draft-line-main"><div><strong>{item.name}</strong><span>{item.supplier}</span></div><button type="button" aria-label={`从草稿移除${item.name}`} onClick={() => toggleSelected(item.id)}><Icon name="close" size={14} /></button></div><div className="draft-line-bottom"><span>建议 +{formatQuantity(quantity, item.unit)}</span><strong>{formatMoney(quantity * item.unitPrice)}</strong></div></div>;
            }) : <div className="draft-empty"><span className="empty-mark"><Icon name="cart" size={18} /></span><strong>还没选原料</strong><p>勾选低库存原料，这里会汇总建议补货量。</p></div>}
          </div>
          <div className="draft-total"><div><span>涉及供应商</span><strong>{supplierCount} 家</strong></div><div><span>预估金额</span><strong>{formatMoney(orderTotal)}</strong></div></div>
          <Button className="button primary-button draft-submit" type="button" disabled={!selectedItems.length} onClick={reviewOrder}>审核并创建草稿 <Icon name="arrow" size={16} /></Button>
          <p className="draft-footnote">草稿创建后仍需店长确认，不会自动发送。</p>
        </aside>
      </div>

      {detail && <div className="drawer-layer" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setDetail(null); }}>
        <aside className="detail-drawer" role="dialog" aria-modal="true" aria-labelledby="detail-title">
          <div className="drawer-header"><div><p className="panel-eyebrow">原料详情</p><h2 id="detail-title">{detail.name}</h2></div><button className="icon-button" type="button" aria-label="关闭详情" onClick={() => setDetail(null)}><Icon name="close" /></button></div>
          <Status item={detail} />
          <div className="detail-stock"><span>现有库存</span><strong>{formatQuantity(detail.stock, detail.unit)}</strong><small>补货线 {formatQuantity(detail.reorderPoint, detail.unit)} · 目标 {formatQuantity(detail.targetStock, detail.unit)}</small><StockMeter item={detail} /></div>
          <dl className="detail-fields"><div><dt>品类</dt><dd>{detail.category}</dd></div><div><dt>存放位置</dt><dd>{detail.detail.split(" · ")[0]}</dd></div><div><dt>供应商</dt><dd>{detail.supplier}</dd></div><div><dt>单价</dt><dd>{formatMoney(detail.unitPrice)} / {detail.unit}</dd></div><div><dt>最近入库</dt><dd>{detail.lastReceived}</dd></div><div><dt>到期提示</dt><dd>{detail.daysToExpiry === null ? "不适用" : `${detail.daysToExpiry} 天后`}</dd></div></dl>
          <div className="detail-note"><span>盘点提示</span><p>{detail.note}</p></div>
          <Button className="button primary-button full-button" type="button" onClick={() => { if (!selectedIds.includes(detail.id)) toggleSelected(detail.id); setDetail(null); showToast(`${detail.name} 已加入补货草稿`); }}>{selectedIds.includes(detail.id) ? "已在补货草稿" : "加入补货草稿"}</Button>
        </aside>
      </div>}

      <Dialog open={reviewOpen} onOpenChange={setReviewOpen}>
        <DialogContent className="review-modal sm:max-w-[720px]" showCloseButton={false}>
          <DialogHeader className="modal-header"><div><p className="panel-eyebrow">西街店 · 未发送</p><DialogTitle className="review-title">审核补货草稿</DialogTitle><DialogDescription>检查每项数量和供应商后，保存为本地草稿。</DialogDescription></div><button className="icon-button" type="button" aria-label="关闭审核窗口" onClick={() => setReviewOpen(false)}><Icon name="close" /></button></DialogHeader>
          <div className="review-items">
            {selectedItems.map((item) => {
              const quantity = quantities[item.id] ?? getSuggestedQuantity(item);
              return <div className="review-row" key={item.id}><div className="review-product"><strong>{item.name}</strong><span>{item.supplier} · {formatMoney(item.unitPrice)} / {item.unit}</span></div><div className="quantity-control"><button type="button" aria-label={`减少${item.name}数量`} onClick={() => setQuantity(item, quantity - item.step)}>−</button><input aria-label={`${item.name}补货数量`} type="number" min={item.step} step={item.step} value={quantity} onChange={(event) => setQuantity(item, event.target.value)} /><span>{item.unit}</span><button type="button" aria-label={`增加${item.name}数量`} onClick={() => setQuantity(item, quantity + item.step)}>＋</button></div><strong className="review-subtotal">{formatMoney(quantity * item.unitPrice)}</strong></div>;
            })}
          </div>
          <div className="review-footer"><span>{selectedItems.length} 种原料 · {supplierCount} 家供应商</span><strong>预估 {formatMoney(orderTotal)}</strong></div>
          <div className="modal-actions"><Button className="button secondary-button" variant="outline" type="button" onClick={() => setReviewOpen(false)}>返回调整</Button><Button className="button primary-button" type="button" onClick={createDraft}>创建本地草稿 <Icon name="arrow" size={16} /></Button></div>
        </DialogContent>
      </Dialog>

      {toast && <div className="toast" role="status" aria-live="polite">{toast}</div>}
    </div>
  );
}
