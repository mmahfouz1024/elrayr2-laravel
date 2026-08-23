import { useState, FormEvent } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AppLayout from '@/Components/AppLayout';
import toast from 'react-hot-toast';

interface EstimationProps {
  estimations: any[];
  catalog_items: any[];
  projects: any[];
}

export default function EstimationIndex({ estimations, catalog_items, projects }: EstimationProps) {
  const [showModal, setShowModal] = useState(false);
  const [selectedEstimation, setSelectedEstimation] = useState<any>(null);

  const [boqRows, setBoqRows] = useState<Array<{
    description: string;
    unit: string;
    quantity: number;
    material_unit_cost: number;
    labor_unit_cost: number;
    section: string;
  }>>([
    { description: 'محبس عدم رجوع Check Valve 4 بوصة', unit: 'عدد', quantity: 10, material_unit_cost: 3200, labor_unit_cost: 450, section: 'غرفة الطلمبات' }
  ]);

  const { data, setData, post, processing, reset } = useForm({
    tender_name: '',
    tender_number: '',
    client_name: '',
    project_id: '',
    submission_date: '',
    overhead_percentage: 15,
    profit_percentage: 10,
    notes: '',
    items: boqRows,
  });

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('ar-EG', {
      style: 'currency',
      currency: 'EGP',
      maximumFractionDigits: 0
    }).format(amount || 0);
  };

  const addBoqRow = () => {
    setBoqRows([...boqRows, {
      description: '',
      unit: 'عدد',
      quantity: 1,
      material_unit_cost: 0,
      labor_unit_cost: 0,
      section: 'أعمال عامة'
    }]);
  };

  const removeBoqRow = (index: number) => {
    setBoqRows(boqRows.filter((_, i) => i !== index));
  };

  const updateBoqRow = (index: number, field: string, value: any) => {
    const updated = [...boqRows];
    (updated[index] as any)[field] = value;
    setBoqRows(updated);
    setData('items', updated);
  };

  // Calculations
  const directMaterialCost = boqRows.reduce((sum, r) => sum + (Number(r.quantity || 0) * Number(r.material_unit_cost || 0)), 0);
  const directLaborCost = boqRows.reduce((sum, r) => sum + (Number(r.quantity || 0) * Number(r.labor_unit_cost || 0)), 0);
  const directTotal = directMaterialCost + directLaborCost;
  const overheadAmount = directTotal * (Number(data.overhead_percentage) / 100);
  const profitAmount = (directTotal + overheadAmount) * (Number(data.profit_percentage) / 100);
  const finalPrice = directTotal + overheadAmount + profitAmount;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    post('/estimation', {
      onSuccess: () => {
        toast.success('تم حفظ المقايسة وعرض السعر بنجاح');
        setShowModal(false);
        reset();
      }
    });
  };

  return (
    <AppLayout title="الهندسة والتسعير والمقايسات (BOQ)" subtitle="إعداد عروض الأسعار، حساب التكاليف، وهامش الربح" icon="📐">
      <Head title="الهندسة والتسعير - الرايق ERP" />

      <div className="page-header">
        <div className="page-header-left">
          <div className="page-title">📐 جدول المقايسات وعروض الأسعار (Estimations)</div>
          <div className="page-description">حساب التكاليف المباشرة وغير المباشرة مع نسب الأرباح ونماذج BOQ</div>
        </div>
        <div className="page-header-actions">
          <button onClick={() => { reset(); setShowModal(true); }} className="btn btn-primary">
            + إعداد مقايسة وعرض سعر جديد
          </button>
        </div>
      </div>

      {/* Estimations Table */}
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>رقم العرض</th>
              <th>اسم المناقصة / المشروع</th>
              <th>العميل</th>
              <th>تكلفة المواد المباشرة</th>
              <th>تكلفة العمالة</th>
              <th>السعر الإجمالي المقدم</th>
              <th>الحالة</th>
            </tr>
          </thead>
          <tbody>
            {estimations.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '3rem' }}>
                  <div className="empty-state">
                    <div className="empty-state-icon">📐</div>
                    <div className="empty-state-title">لا توجد مقايسات مسجلة</div>
                    <div className="empty-state-description">اضغط على زر إعداد مقايسة لإضافة عرض سعر جديد</div>
                  </div>
                </td>
              </tr>
            ) : (
              estimations.map(est => (
                <tr key={est.id}>
                  <td style={{ fontWeight: 700, color: 'var(--brand-primary-light)' }}>
                    {est.tender_number || 'TND-' + est.id.substring(0, 6)}
                  </td>
                  <td style={{ fontWeight: 700 }}>{est.tender_name}</td>
                  <td>{est.client_name || est.project?.client_name || 'غير محدد'}</td>
                  <td>{formatMoney(est.total_material_cost)}</td>
                  <td>{formatMoney(est.total_labor_cost)}</td>
                  <td style={{ fontWeight: 800, color: '#10b981', fontSize: '1rem' }}>
                    {formatMoney(est.total_price)}
                  </td>
                  <td>
                    <span className="badge badge-warning">
                      {est.status === 'draft' ? 'مسودة' : est.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* BOQ Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal modal-xl">
            <div className="modal-header">
              <div className="modal-title">📐 إعداد مقايسة بنود وحساب السعر (BOQ Sheet)</div>
              <button onClick={() => setShowModal(false)} className="btn-icon btn-ghost">✕</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                {/* Tender Header info */}
                <div className="form-grid form-grid-3" style={{ marginBottom: '1.25rem' }}>
                  <div className="form-group">
                    <label className="form-label required">اسم المناقصة / العملية</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      placeholder="مثال: توريد وتركيب شبكة إنذار الحريق"
                      value={data.tender_name}
                      onChange={e => setData('tender_name', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">العميل / المالك</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="اسم العميل"
                      value={data.client_name}
                      onChange={e => setData('client_name', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">ربط بمشروع حالي</label>
                    <select
                      className="form-control"
                      value={data.project_id}
                      onChange={e => setData('project_id', e.target.value)}
                    >
                      <option value="">-- اختياري --</option>
                      {projects.map(p => (
                        <option key={p.id} value={p.id}>{p.name} ({p.code})</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* BOQ Items Builder */}
                <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>📋 بنود المقايسة والمواد (BOQ Items)</div>
                  <button type="button" onClick={addBoqRow} className="btn btn-outline btn-sm">
                    + إضافة بند جديد
                  </button>
                </div>

                <div className="table-wrapper" style={{ maxHeight: '250px', marginBottom: '1.25rem' }}>
                  <table className="data-table" style={{ fontSize: '0.8rem' }}>
                    <thead>
                      <tr>
                        <th>بند العمل / التوصيف</th>
                        <th style={{ width: '80px' }}>الوحدة</th>
                        <th style={{ width: '90px' }}>الكمية</th>
                        <th style={{ width: '110px' }}>سعر الوحدة مواد</th>
                        <th style={{ width: '110px' }}>سعر الوحدة مصنعية</th>
                        <th style={{ width: '110px' }}>الإجمالي المباشر</th>
                        <th style={{ width: '50px' }}>حذف</th>
                      </tr>
                    </thead>
                    <tbody>
                      {boqRows.map((row, idx) => {
                        const rowTotal = (Number(row.quantity || 0) * (Number(row.material_unit_cost || 0) + Number(row.labor_unit_cost || 0)));
                        return (
                          <tr key={idx}>
                            <td>
                              <input
                                type="text"
                                required
                                className="form-control"
                                style={{ padding: '0.3rem 0.5rem', fontSize: '0.8rem' }}
                                value={row.description}
                                onChange={e => updateBoqRow(idx, 'description', e.target.value)}
                                placeholder="وصف البند الفني..."
                              />
                            </td>
                            <td>
                              <input
                                type="text"
                                className="form-control"
                                style={{ padding: '0.3rem 0.5rem', fontSize: '0.8rem' }}
                                value={row.unit}
                                onChange={e => updateBoqRow(idx, 'unit', e.target.value)}
                              />
                            </td>
                            <td>
                              <input
                                type="number"
                                step="0.01"
                                className="form-control"
                                style={{ padding: '0.3rem 0.5rem', fontSize: '0.8rem' }}
                                value={row.quantity}
                                onChange={e => updateBoqRow(idx, 'quantity', Number(e.target.value))}
                              />
                            </td>
                            <td>
                              <input
                                type="number"
                                step="0.01"
                                className="form-control"
                                style={{ padding: '0.3rem 0.5rem', fontSize: '0.8rem' }}
                                value={row.material_unit_cost}
                                onChange={e => updateBoqRow(idx, 'material_unit_cost', Number(e.target.value))}
                              />
                            </td>
                            <td>
                              <input
                                type="number"
                                step="0.01"
                                className="form-control"
                                style={{ padding: '0.3rem 0.5rem', fontSize: '0.8rem' }}
                                value={row.labor_unit_cost}
                                onChange={e => updateBoqRow(idx, 'labor_unit_cost', Number(e.target.value))}
                              />
                            </td>
                            <td style={{ fontWeight: 700 }}>{formatMoney(rowTotal)}</td>
                            <td>
                              <button type="button" onClick={() => removeBoqRow(idx)} className="btn-icon btn-ghost text-danger" style={{ fontSize: '0.9rem' }}>
                                ✕
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Calculation Summary */}
                <div style={{
                  padding: '1.25rem',
                  background: 'rgba(15, 17, 24, 0.95)',
                  border: '1px solid rgba(197, 155, 39, 0.3)',
                  borderRadius: '12px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: '1rem',
                  alignItems: 'center'
                }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>التكلفة المباشرة الإجمالية</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>{formatMoney(directTotal)}</div>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>المصاريف الإدارية (%)</div>
                    <input
                      type="number"
                      className="form-control"
                      style={{ padding: '0.3rem 0.5rem', width: '80px', marginTop: '4px' }}
                      value={data.overhead_percentage}
                      onChange={e => setData('overhead_percentage', Number(e.target.value))}
                    />
                  </div>

                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>هامش الربح المطلوب (%)</div>
                    <input
                      type="number"
                      className="form-control"
                      style={{ padding: '0.3rem 0.5rem', width: '80px', marginTop: '4px' }}
                      value={data.profit_percentage}
                      onChange={e => setData('profit_percentage', Number(e.target.value))}
                    />
                  </div>

                  <div style={{ padding: '0.5rem 1rem', background: 'rgba(16, 185, 129, 0.15)', borderRadius: '8px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                    <div style={{ fontSize: '0.75rem', color: '#6ee7b7' }}>السعر النهائي المقترح للعميل</div>
                    <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#10b981' }}>{formatMoney(finalPrice)}</div>
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-outline">إلغاء</button>
                <button type="submit" disabled={processing} className="btn btn-primary">
                  {processing ? 'جاري الحفظ...' : 'حفظ المقايسة واعتماد السعر ←'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
