import { useState, FormEvent } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AppLayout from '@/Components/AppLayout';
import toast from 'react-hot-toast';

interface SubcontractorProps {
  subcontractors: any[];
  contracts: any[];
  projects: any[];
}

export default function SubcontractorsIndex({ subcontractors, contracts, projects }: SubcontractorProps) {
  const [activeTab, setActiveTab] = useState<'subcontractors' | 'contracts' | 'ipcs'>('subcontractors');
  const [showSubModal, setShowSubModal] = useState(false);
  const [showContractModal, setShowContractModal] = useState(false);
  const [showIpcModal, setShowIpcModal] = useState(false);

  const subForm = useForm({
    name: '',
    specialty: 'أعمال عزل ولحام',
    contact_person: '',
    phone: '',
    email: '',
  });

  const contractForm = useForm({
    subcontractor_id: '',
    project_id: '',
    contract_number: '',
    scope_of_work: '',
    contract_value: '',
    retention_percentage: 5,
  });

  const ipcForm = useForm({
    contract_id: '',
    ipc_number: '',
    current_work_value: '',
    previous_work_value: 0,
    penalty_amount: 0,
  });

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('ar-EG', {
      style: 'currency',
      currency: 'EGP',
      maximumFractionDigits: 0
    }).format(amount || 0);
  };

  const handleCreateSub = (e: FormEvent) => {
    e.preventDefault();
    subForm.post('/subcontractors', {
      onSuccess: () => {
        toast.success('تمت إضافة مقاول الباطن بنجاح');
        setShowSubModal(false);
        subForm.reset();
      }
    });
  };

  const handleCreateContract = (e: FormEvent) => {
    e.preventDefault();
    contractForm.post('/subcontractors/contracts', {
      onSuccess: () => {
        toast.success('تم إبرام العقد بنجاح');
        setShowContractModal(false);
        contractForm.reset();
      }
    });
  };

  const handleCreateIpc = (e: FormEvent) => {
    e.preventDefault();
    ipcForm.post('/subcontractors/ipcs', {
      onSuccess: () => {
        toast.success('تم تسجيل مستخلص مقاول الباطن');
        setShowIpcModal(false);
        ipcForm.reset();
      }
    });
  };

  return (
    <AppLayout title="مقاولو الباطن والعقود التنفيذية" subtitle="إدارة المقاولين، عقود الباطن، والمستخلصات المرحلية" icon="🤝">
      <Head title="مقاولو الباطن - الرايق ERP" />

      <div className="page-header">
        <div className="page-header-left">
          <div className="page-title">🤝 إدارة مقاولي الباطن والشركاء التنفيذيين</div>
          <div className="page-description">حصر عقود الأعمال التخصصية ومستخلصات الإنجاز وحسن التنفيذ</div>
        </div>
        <div className="page-header-actions">
          {activeTab === 'subcontractors' && (
            <button onClick={() => setShowSubModal(true)} className="btn btn-primary">
              + إضافة مقاول جديد
            </button>
          )}
          {activeTab === 'contracts' && (
            <button onClick={() => setShowContractModal(true)} className="btn btn-primary">
              + إبرام عقد مقاول باطن
            </button>
          )}
          {activeTab === 'ipcs' && (
            <button onClick={() => setShowIpcModal(true)} className="btn btn-primary">
              + إصدار مستخلص لمقاول باطن
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button
          onClick={() => setActiveTab('subcontractors')}
          className={`tab-btn ${activeTab === 'subcontractors' ? 'active' : ''}`}
        >
          🏢 دليل مقاولي الباطن ({subcontractors.length})
        </button>
        <button
          onClick={() => setActiveTab('contracts')}
          className={`tab-btn ${activeTab === 'contracts' ? 'active' : ''}`}
        >
          📜 العقود الجارية ({contracts.length})
        </button>
      </div>

      {/* Tab 1: Subcontractors */}
      {activeTab === 'subcontractors' && (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>اسم المقاول / الشركة</th>
                <th>التخصص الدقيق</th>
                <th>مسؤول الاتصال</th>
                <th>رقم الهاتف</th>
                <th>عدد العقود</th>
                <th>الحالة</th>
              </tr>
            </thead>
            <tbody>
              {subcontractors.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '3rem' }}>
                    <div className="empty-state">
                      <div className="empty-state-icon">🤝</div>
                      <div className="empty-state-title">لا يوجد مقاولو باطن مسجلين</div>
                    </div>
                  </td>
                </tr>
              ) : (
                subcontractors.map(sub => (
                  <tr key={sub.id}>
                    <td style={{ fontWeight: 700 }}>{sub.name}</td>
                    <td>{sub.specialty}</td>
                    <td>{sub.contact_person || '-'}</td>
                    <td>{sub.phone || '-'}</td>
                    <td style={{ fontWeight: 700 }}>{sub.contracts_count || sub.contracts?.length || 0} عقود</td>
                    <td>
                      <span className="badge badge-success">معتمد ونشط</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 2: Contracts */}
      {activeTab === 'contracts' && (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>رقم العقد</th>
                <th>المقاول</th>
                <th>المشروع</th>
                <th>نطاق الأعمال</th>
                <th>قيمة العقد</th>
                <th>نسبة التأمين (حسن التنفيذ)</th>
                <th>الحالة</th>
              </tr>
            </thead>
            <tbody>
              {contracts.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '3rem' }}>
                    <div className="empty-state">
                      <div className="empty-state-icon">📜</div>
                      <div className="empty-state-title">لا توجد عقود باطن مسجلة</div>
                    </div>
                  </td>
                </tr>
              ) : (
                contracts.map(c => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 700, color: 'var(--brand-primary-light)' }}>{c.contract_number}</td>
                    <td style={{ fontWeight: 700 }}>{c.subcontractor?.name}</td>
                    <td style={{ fontWeight: 600 }}>{c.project?.name}</td>
                    <td>{c.scope_of_work || 'أعمال شبكات وتركيبات'}</td>
                    <td style={{ fontWeight: 800, color: '#10b981' }}>{formatMoney(c.contract_value)}</td>
                    <td>{c.retention_percentage}%</td>
                    <td>
                      <span className="badge badge-success">{c.status}</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Subcontractor Modal */}
      {showSubModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <div className="modal-title">🤝 إضافة مقاول باطن جديد</div>
              <button onClick={() => setShowSubModal(false)} className="btn-icon btn-ghost">✕</button>
            </div>
            <form onSubmit={handleCreateSub}>
              <div className="modal-body">
                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label required">اسم الشركة أو المقاول</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    placeholder="مثال: شركة النصر لأعمال العزل"
                    value={subForm.data.name}
                    onChange={e => subForm.setData('name', e.target.value)}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label required">التخصص الفني</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    placeholder="مثال: أعمال لحام، عزل حراري، شبكات صواعد..."
                    value={subForm.data.specialty}
                    onChange={e => subForm.setData('specialty', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">رقم الهاتف</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="010..."
                    value={subForm.data.phone}
                    onChange={e => subForm.setData('phone', e.target.value)}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setShowSubModal(false)} className="btn btn-outline">إلغاء</button>
                <button type="submit" disabled={subForm.processing} className="btn btn-primary">
                  حفظ المقاول ←
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Contract Modal */}
      {showContractModal && (
        <div className="modal-overlay">
          <div className="modal modal-lg">
            <div className="modal-header">
              <div className="modal-title">📜 إبرام عقد مقاول باطن لمشروع</div>
              <button onClick={() => setShowContractModal(false)} className="btn-icon btn-ghost">✕</button>
            </div>
            <form onSubmit={handleCreateContract}>
              <div className="modal-body">
                <div className="form-grid form-grid-2" style={{ marginBottom: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label required">اختر المقاول</label>
                    <select
                      required
                      className="form-control"
                      value={contractForm.data.subcontractor_id}
                      onChange={e => contractForm.setData('subcontractor_id', e.target.value)}
                    >
                      <option value="">-- اختر المقاول --</option>
                      {subcontractors.map(s => (
                        <option key={s.id} value={s.id}>{s.name} ({s.specialty})</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label required">المشروع</label>
                    <select
                      required
                      className="form-control"
                      value={contractForm.data.project_id}
                      onChange={e => contractForm.setData('project_id', e.target.value)}
                    >
                      <option value="">-- اختر المشروع --</option>
                      {projects.map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label required">رقم العقد</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      placeholder="SUB-2026-001"
                      value={contractForm.data.contract_number}
                      onChange={e => contractForm.setData('contract_number', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label required">قيمة العقد الإجمالية (ج.م)</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      className="form-control"
                      placeholder="0.00"
                      value={contractForm.data.contract_value}
                      onChange={e => contractForm.setData('contract_value', e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">نطاق ومواصفات الأعمال المسندة</label>
                  <textarea
                    rows={3}
                    className="form-control"
                    placeholder="شرح البنود المتفق على تنفيذها..."
                    value={contractForm.data.scope_of_work}
                    onChange={e => contractForm.setData('scope_of_work', e.target.value)}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setShowContractModal(false)} className="btn btn-outline">إلغاء</button>
                <button type="submit" disabled={contractForm.processing} className="btn btn-primary">
                  حفظ العقد ←
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
