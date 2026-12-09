import { formatMoney, suppliers } from "../data/inventory";

export default function SuppliersDashboard() {
  return (
    <section className="page-view">
      <div className="page-heading"><div><div className="page-eyebrow">西街店 / 采购协作</div><h1>供应商</h1><p>配送时段、起订金额和联系信息，供补货前核对。</p></div></div>
      <div className="summary-strip" aria-label="供应商摘要">
        <div className="summary-lead"><span>合作供应商</span><strong>{suppliers.length}<small> 家</small></strong></div>
        <div className="summary-divider" />
        <div className="summary-item"><span>配送最早时段</span><strong>每日 07:00 起</strong></div>
        <div className="summary-note"><i />起订金额按供应商分别核对</div>
      </div>
      <div className="supplier-list" role="list" aria-label="供应商列表">
        {suppliers.map((supplier) => <article className="supplier-row" key={supplier.id} role="listitem">
          <div className="supplier-main"><span className="supplier-monogram" aria-hidden="true">{supplier.name.slice(0, 1)}</span><div><strong>{supplier.name}</strong><span>{supplier.category}</span></div></div>
          <div className="supplier-field"><span>到货时间</span><strong>{supplier.leadTime}</strong></div>
          <div className="supplier-field"><span>配送安排</span><strong>{supplier.delivery}</strong></div>
          <div className="supplier-contact">{supplier.contact}</div>
          <div className="supplier-minimum">起订 {formatMoney(supplier.orderMinimum)}</div>
        </article>)}
      </div>
      <p className="supplier-note">演示数据仅用于原型展示，联系人和配送安排不对应真实供应商。</p>
    </section>
  );
}
