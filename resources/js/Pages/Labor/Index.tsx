import { useState, FormEvent } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AppLayout from '@/Components/AppLayout';
import toast from 'react-hot-toast';

interface LaborProps {
  attendance_logs: any[];
  labors: any[];
  projects: any[];
  selected_date: string;
  selected_project_id?: string;
  summary: {
    total_wages: number;
    present_count: number;
    overtime_hours: number;
  };
}

export default function LaborIndex({ attendance_logs, labors, projects, selected_date, selected_project_id, summary }: LaborProps) {
  const [showAddLaborModal, setShowAddLaborModal] = useState(false);
  const [showAttendanceModal, setShowAttendanceModal] = useState(false);

  const laborForm = useForm({
    worker_name: '',
    craft: 'فني شبكات حريق',
    daily_wage: '',
    national_id: '',
    phone: '',
  });

  const attendanceForm = useForm({
    labor_id: '',
    project_id: selected_project_id || (projects[0]?.id || ''),
    attendance_date: selected_date,
    status: 'present',
    hours_worked: 8,
    overtime_hours: 0,
    notes: '',
  });

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('ar-EG', {
      style: 'currency',
      currency: 'EGP',
      maximumFractionDigits: 0
    }).format(amount || 0);
  };

  const handleDateChange = (newDate: string) => {
    router.get('/labor', { date: newDate, project_id: selected_project_id }, { preserveState: true });
  };

  const handleProjectFilter = (projId: string) => {
    router.get('/labor', { date: selected_date, project_id: projId }, { preserveState: true });
  };

  const handleAddLabor = (e: FormEvent) => {
    e.preventDefault();
    laborForm.post('/labor/store', {
      onSuccess: () => {
        toast.success('تمت إضافة العامل بنجاح');
        setShowAddLaborModal(false);
        laborForm.reset();
      }
    });
  };

  const handleRecordAttendance = (e: FormEvent) => {
    e.preventDefault();
    attendanceForm.post('/labor/attendance', {
      onSuccess: () => {
        toast.success('تم تسجيل الحضور واحتساب اليومية');
        setShowAttendanceModal(false);
      }
    });
  };

  return (
    <AppLayout title="العمالة اليومية ومسيرات الموقع" subtitle="حضور العمالة، أجور اليوميات، وحساب الساعات الإضافية" icon="👷">
      <Head title="العمالة اليومية - الرايق ERP" />

      {/* Page Header */}
      <div className="page-header">
        <div className="page-header-left">
          <div className="page-title">👷 دفتر حضور ويوميات العمالة الميدانية</div>
          <div className="page-description">تسجيل حضور فنيين وعمال المواقع مع حساب الأجر اليومي والإضافي</div>
        </div>
        <div className="page-header-actions">
          <button onClick={() => setShowAttendanceModal(true)} className="btn btn-primary">
            + تسجيل حضور عامل
          </button>
          <button onClick={() => setShowAddLaborModal(true)} className="btn btn-outline">
            + إضافة عامل جديد
          </button>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: '1.25rem' }}>
        <div className="stat-card success">
          <div className="stat-card-icon">👥</div>
          <div className="stat-value">{summary?.present_count || 0} عامل</div>
          <div className="stat-label">إجمالي الحضور لهذا اليوم</div>
        </div>

        <div className="stat-card accent">
          <div className="stat-card-icon">⏰</div>
          <div className="stat-value">{summary?.overtime_hours || 0} ساعة</div>
          <div className="stat-label">ساعات العمل الإضافي (Overtime)</div>
        </div>

        <div className="stat-card card-kpi-contracts">
          <div className="stat-card-icon">💵</div>
          <div className="stat-value" style={{ fontSize: '1.5rem' }}>{formatMoney(summary?.total_wages || 0)}</div>
          <div className="stat-label">إجمالي مستحقات اليوميات المسجلة</div>
        </div>
      </div>

      {/* Date & Project Filter Bar */}
      <div className="card" style={{ marginBottom: '1.25rem', padding: '1rem' }}>
        <div className="form-grid form-grid-3">
          <div className="form-group">
            <label className="form-label">تاريخ الحضور</label>
            <input
              type="date"
              className="form-control"
              value={selected_date}
              onChange={e => handleDateChange(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">تصفية حسب المشروع</label>
            <select
              className="form-control"
              value={selected_project_id || ''}
              onChange={e => handleProjectFilter(e.target.value)}
            >
              <option value="">-- جميع المشاريع --</option>
              {projects.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Attendance Ledger Table */}
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>اسم العامل</th>
              <th>المهنة / التخصص</th>
              <th>المشروع / الموقع</th>
              <th>ساعات العمل</th>
              <th>الإضافي</th>
              <th>الأجر اليومي الأساسي</th>
              <th>المستحق الإجمالي</th>
              <th>الحالة</th>
            </tr>
          </thead>
          <tbody>
            {attendance_logs.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', padding: '3rem' }}>
                  <div className="empty-state">
                    <div className="empty-state-icon">👷</div>
                    <div className="empty-state-title">لا توجد سجلات حضور مسجلة لهذا التاريخ</div>
                  </div>
                </td>
              </tr>
            ) : (
              attendance_logs.map(log => (
                <tr key={log.id}>
                  <td style={{ fontWeight: 700 }}>{log.labor?.worker_name}</td>
                  <td>{log.labor?.craft}</td>
                  <td style={{ fontWeight: 600 }}>{log.project?.name}</td>
                  <td>{log.hours_worked} س</td>
                  <td>{log.overtime_hours > 0 ? `${log.overtime_hours} س` : '-'}</td>
                  <td>{formatMoney(log.daily_rate)}</td>
                  <td style={{ fontWeight: 800, color: '#10b981' }}>{formatMoney(log.calculated_wage)}</td>
                  <td>
                    <span className={`badge ${log.status === 'present' ? 'badge-success' : 'badge-danger'}`}>
                      {log.status === 'present' ? 'حاضر' : 'غائب'}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Record Attendance Modal */}
      {showAttendanceModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <div className="modal-title">👷 تسجيل حضور ويومية عامل موقع</div>
              <button onClick={() => setShowAttendanceModal(false)} className="btn-icon btn-ghost">✕</button>
            </div>
            <form onSubmit={handleRecordAttendance}>
              <div className="modal-body">
                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label required">اختر العامل</label>
                  <select
                    required
                    className="form-control"
                    value={attendanceForm.data.labor_id}
                    onChange={e => attendanceForm.setData('labor_id', e.target.value)}
                  >
                    <option value="">-- اختر العامل --</option>
                    {labors.map(l => (
                      <option key={l.id} value={l.id}>{l.worker_name} ({l.craft}) - {formatMoney(l.daily_wage)}/يوم</option>
                    ))}
                  </select>
                </div>

                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label required">المشروع</label>
                  <select
                    required
                    className="form-control"
                    value={attendanceForm.data.project_id}
                    onChange={e => attendanceForm.setData('project_id', e.target.value)}
                  >
                    <option value="">-- اختر المشروع --</option>
                    {projects.map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>

                <div className="form-grid form-grid-2">
                  <div className="form-group">
                    <label className="form-label required">ساعات العمل الأساسية</label>
                    <input
                      type="number"
                      step="0.5"
                      required
                      className="form-control"
                      value={attendanceForm.data.hours_worked}
                      onChange={e => attendanceForm.setData('hours_worked', Number(e.target.value))}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">ساعات إضافية (Overtime)</label>
                    <input
                      type="number"
                      step="0.5"
                      className="form-control"
                      value={attendanceForm.data.overtime_hours}
                      onChange={e => attendanceForm.setData('overtime_hours', Number(e.target.value))}
                    />
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setShowAttendanceModal(false)} className="btn btn-outline">إلغاء</button>
                <button type="submit" disabled={attendanceForm.processing} className="btn btn-primary">
                  حفظ الحساب واليومية ←
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Labor Modal */}
      {showAddLaborModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <div className="modal-title">👷 إضافة عامل يومية جديد</div>
              <button onClick={() => setShowAddLaborModal(false)} className="btn-icon btn-ghost">✕</button>
            </div>
            <form onSubmit={handleAddLabor}>
              <div className="modal-body">
                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label required">الاسم الكامل للعامل</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    placeholder="مثال: أحمد عبد الله"
                    value={laborForm.data.worker_name}
                    onChange={e => laborForm.setData('worker_name', e.target.value)}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label required">المهنة / التخصص</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    placeholder="مثال: فني لحام / مساعد فني / سباك حريق"
                    value={laborForm.data.craft}
                    onChange={e => laborForm.setData('craft', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label required">اليومية الأساسية (ج.م / 8 ساعات)</label>
                  <input
                    type="number"
                    step="1"
                    required
                    className="form-control"
                    placeholder="مثال: 450"
                    value={laborForm.data.daily_wage}
                    onChange={e => laborForm.setData('daily_wage', e.target.value)}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setShowAddLaborModal(false)} className="btn btn-outline">إلغاء</button>
                <button type="submit" disabled={laborForm.processing} className="btn btn-primary">
                  حفظ العامل ←
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
