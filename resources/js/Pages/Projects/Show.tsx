import { useState } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AppLayout from '@/Components/AppLayout';
import toast from 'react-hot-toast';

interface ProjectShowProps {
  project: any;
  users: any[];
  finance_summary: {
    contract_value: number;
    total_expenses: number;
    total_labor_wages: number;
    total_subcontractors: number;
    total_billed: number;
    total_spent: number;
    net_profit: number;
  };
}

export default function ProjectShow({ project, users, finance_summary }: ProjectShowProps) {
  const [activeTab, setActiveTab] = useState<'phases' | 'costs' | 'documents' | 'reports'>('phases');
  const [showPhaseModal, setShowPhaseModal] = useState(false);
  const [selectedPhase, setSelectedPhase] = useState<any>(null);
  const [phaseProgress, setPhaseProgress] = useState('');

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('ar-EG', {
      style: 'currency',
      currency: 'EGP',
      maximumFractionDigits: 0
    }).format(amount || 0);
  };

  const handleUpdatePhase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPhase) return;

    router.post(`/projects/${project.id}/phases/${selectedPhase.id}`, {
      actual_progress: phaseProgress,
    }, {
      onSuccess: () => {
        toast.success('تم تحديث نسبة الإنجاز للمرحلة');
        setShowPhaseModal(false);
      }
    });
  };

  return (
    <AppLayout title={project.name} subtitle={`كود المشروع: ${project.code} • العميل: ${project.client_name}`} icon="🏗️">
      <Head title={`${project.name} - تفاصيل المشروع`} />

      {/* Top Project Financial KPI Cards */}
      <div className="project-kpi-grid">
        <div className="project-kpi-card blue">
          <div className="card-content">
            <div className="card-label">قيمة العقد الإجمالية</div>
            <div className="card-value">{formatMoney(finance_summary.contract_value)}</div>
            <div className="card-subtext">شامل الأعمال والتوريدات</div>
          </div>
          <div className="card-icon-watermark">💼</div>
        </div>

        <div className="project-kpi-card red">
          <div className="card-content">
            <div className="card-label">إجمالي التكاليف والمصروفات</div>
            <div className="card-value">{formatMoney(finance_summary.total_spent)}</div>
            <div className="card-subtext">مواد + عمالة + مقاولي باطن</div>
          </div>
          <div className="card-icon-watermark">🧾</div>
        </div>

        <div className="project-kpi-card green">
          <div className="card-content">
            <div className="card-label">المستخلصات المعتمدة (المالك)</div>
            <div className="card-value">{formatMoney(finance_summary.total_billed)}</div>
            <div className="card-subtext">المبالغ المحصلة فعلياً</div>
          </div>
          <div className="card-icon-watermark">📄</div>
        </div>

        <div className="project-kpi-card orange">
          <div className="card-content">
            <div className="card-label">صافي التدفق المالي للمشروع</div>
            <div className="card-value">{formatMoney(finance_summary.net_profit)}</div>
            <div className="card-subtext">التحصيل مطروحاً منه المصروفات</div>
          </div>
          <div className="card-icon-watermark">📈</div>
        </div>
      </div>

      {/* Project Navigation Tabs */}
      <div className="tabs">
        <button
          onClick={() => setActiveTab('phases')}
          className={`tab-btn ${activeTab === 'phases' ? 'active' : ''}`}
        >
          📊 مراحل التنفيذ ونسب الإنجاز
        </button>
        <button
          onClick={() => setActiveTab('costs')}
          className={`tab-btn ${activeTab === 'costs' ? 'active' : ''}`}
        >
          💰 تفاصيل التكاليف والمصروفات
        </button>
        <button
          onClick={() => setActiveTab('documents')}
          className={`tab-btn ${activeTab === 'documents' ? 'active' : ''}`}
        >
          📁 المخططات والمستندات ({project.documents?.length || 0})
        </button>
      </div>

      {/* Tab 1: Project Phases */}
      {activeTab === 'phases' && (
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">🏗️ المراحل التنفيذية للمشروع</div>
              <div className="card-subtitle">توزيع نسب الإنجاز الفعلي مقارنة بالمخطط الزمني</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {project.phases?.map((phase: any) => (
              <div key={phase.id} style={{
                padding: '1.25rem',
                background: 'var(--bg-card-hover)',
                borderRadius: '12px',
                border: '1px solid var(--border-normal)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1rem', color: '#fff' }}>{phase.phase_name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>الوزن النسبي: {phase.weight_percentage}%</div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#10b981' }}>
                      {phase.actual_progress}%
                    </div>
                    <button
                      onClick={() => {
                        setSelectedPhase(phase);
                        setPhaseProgress(String(phase.actual_progress));
                        setShowPhaseModal(true);
                      }}
                      className="btn btn-outline btn-sm"
                    >
                      ✏️ تحديث النسبة
                    </button>
                  </div>
                </div>

                <div className="progress-bar">
                  <div
                    className="progress-fill success"
                    style={{ width: `${Math.min(100, Math.max(0, phase.actual_progress))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Project Costs Summary */}
      {activeTab === 'costs' && (
        <div className="dashboard-grid-1-1">
          <div className="card">
            <div className="card-header">
              <div className="card-title">🧾 تفاصيل المصروفات المباشرة</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                <span>مشتريات ومواد موقع</span>
                <span style={{ fontWeight: 700 }}>{formatMoney(finance_summary.total_expenses)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                <span>أجور العمالة اليومية</span>
                <span style={{ fontWeight: 700 }}>{formatMoney(finance_summary.total_labor_wages)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                <span>عقود مقاولي الباطن</span>
                <span style={{ fontWeight: 700 }}>{formatMoney(finance_summary.total_subcontractors)}</span>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="card-title">📊 تحليل هوامش الربحية للمشروع</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', border: '1px solid rgba(16,185,129,0.3)' }}>
                <div style={{ fontSize: '0.85rem', color: '#6ee7b7' }}>نسبة الصرف من الميزانية التعاقدية</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#10b981', marginTop: '0.25rem' }}>
                  {finance_summary.contract_value > 0 ? ((finance_summary.total_spent / finance_summary.contract_value) * 100).toFixed(1) : 0}%
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Documents */}
      {activeTab === 'documents' && (
        <div className="card">
          <div className="card-header">
            <div className="card-title">📁 مستندات ومخططات المشروع</div>
          </div>

          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>اسم المستند</th>
                  <th>تاريخ الرفع</th>
                  <th>رابط التحميل</th>
                </tr>
              </thead>
              <tbody>
                {project.documents?.length === 0 ? (
                  <tr>
                    <td colSpan={3} style={{ textAlign: 'center', padding: '2rem' }}>لا توجد مستندات مرفوعة بعد</td>
                  </tr>
                ) : (
                  project.documents.map((doc: any) => (
                    <tr key={doc.id}>
                      <td style={{ fontWeight: 600 }}>📄 {doc.document_name}</td>
                      <td>{new Date(doc.uploaded_at).toLocaleDateString('ar-EG')}</td>
                      <td>
                        <a href={doc.file_url} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                          تحميل المستند 📥
                        </a>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Update Phase Modal */}
      {showPhaseModal && (
        <div className="modal-overlay">
          <div className="modal" style={{ maxWidth: '400px' }}>
            <div className="modal-header">
              <div className="modal-title">تحديث نسبة إنجاز: {selectedPhase?.phase_name}</div>
              <button onClick={() => setShowPhaseModal(false)} className="btn-icon btn-ghost">✕</button>
            </div>
            <form onSubmit={handleUpdatePhase}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label required">نسبة الإنجاز الفعلي (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="1"
                    required
                    className="form-control"
                    value={phaseProgress}
                    onChange={e => setPhaseProgress(e.target.value)}
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" onClick={() => setShowPhaseModal(false)} className="btn btn-outline">إلغاء</button>
                <button type="submit" className="btn btn-primary">حفظ التحديث</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
