"use client";

import Link from "next/link";
import { formatMoney, formatQuantity } from "../data/inventory";
import { useWorkspace } from "./WorkspaceShell";

export default function OrdersDashboard() {
  const { orders } = useWorkspace();
  return (
    <section className="page-view">
      <div className="page-heading">
        <div><div className="page-eyebrow">西街店 / 采购记录</div><h1>补货单</h1><p>查看尚未发送的补货草稿。</p></div>
        <Link className="button primary-button" href="/">返回库存</Link>
      </div>
      <div className="summary-strip" aria-label="补货单摘要">
        <div className="summary-lead"><span>本地草稿</span><strong>{orders.length}<small> 张</small></strong></div>
        <div className="summary-divider" />
        <div className="summary-item"><span>草稿金额</span><strong>{formatMoney(orders.reduce((sum, order) => sum + order.total, 0))}</strong></div>
        <div className="summary-note"><i />仅保存在当前演示会话</div>
      </div>
      {orders.length ? <div className="order-list">
        {orders.map((order) => {
          const supplierCount = new Set(order.items.map((item) => item.supplierId)).size;
          return <article className="order-card" key={order.id}>
            <header className="order-card-header"><div><p className="order-number">{order.number}</p><p className="order-date">创建于 {order.createdAt}</p></div><div className="order-card-total"><span>预估金额</span><strong>{formatMoney(order.total)}</strong></div></header>
            <div className="table-scroll"><table className="order-table"><thead><tr><th>原料</th><th>供应商</th><th className="right">数量</th><th className="right">小计</th></tr></thead><tbody>{order.items.map((item) => <tr key={item.id}><td>{item.name}</td><td>{item.supplier}</td><td className="right">{formatQuantity(item.quantity, item.unit)}</td><td className="right">{formatMoney(item.quantity * item.unitPrice)}</td></tr>)}</tbody></table></div>
            <footer className="order-card-footer"><span>{order.items.length} 种原料 · {supplierCount} 家供应商 · 未发送</span><span className="order-draft-pill"><i />等待店长确认</span></footer>
          </article>;
        })}
      </div> : <div className="empty-panel"><span className="empty-mark">＋</span><h2>还没有补货草稿</h2><p>从库存页选择需要补货的原料，审核数量后即可创建本地草稿。</p><Link className="button primary-button" href="/">去库存页选择</Link></div>}
    </section>
  );
}
