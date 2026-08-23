import { useState, FormEvent } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AppLayout from '@/Components/AppLayout';
import toast from 'react-hot-toast';

interface HrProps {
  employees: any[];
  payroll: any[];
  today_attendance: any[];
  stats: {
    total_employees: number;
    active_employees: number;
    present_today: number;
  };
}

export default function HrIndex({ employees, payroll, today_attendance, stats }: HrProps) {
  const [activeTab, setActiveTab] = useState<'employees' | 'payroll' | 'attendance'>('employees');
  const [showAddEmployeeModal, setShowAddEmployeeModal] = useState(false);

  const employeeForm = useForm({
    full_name: '',
    job_title: 'مهندس موقع',
    department: 'المكتب الفني والتنفيذ',
    phone: '',
    email: '',
    basic_salary: '',
    housing_allowance: '0',
    transport_allowance: '0',
    hire_date: '',
    contract_type: 'full_time',
  });

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('ar-EG', {
      style: 'currency',
      currency: 'EGP',
      maximumFractionDigits: 0
    }).format(amount || 0);
  };

  const handleCreateEmployee = (e: FormEvent) => {
    e.preventDefault();
    employeeForm.post('/hr/employees', {
      onSuccess: () => {
        toast.success('تمت إضافة الموظف بنجاح');
        setShowAddEmployeeModal(false);
        employeeForm.reset();
      }
    });
  };

  return (
    <AppLayout title="الموارد البشرية وشؤون الموظفين (HR)" subtitle="سجلات الموظفين، الرواتب والبدلات، وحضور الكوادر" icon="👨‍💼">
      <Head title="الموارد البشرية - الرايق ERP" />

      {/* HR Stats */}
      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: '1.25rem' }}>
        <div className="stat-card card-kpi-employees">
          <div className="stat-card-icon">👥</div>
          <div className="stat-value">{stats.total_employees} موظف</div>
          <div className="stat-label">إجمالي الكادر الوظيفي بالشركة</div>
        </div>

        <div className="stat-card success">
          <div className="stat-card-icon">✓</div>
          <div className="stat-value">{stats.active_employees} موظف</div>
          <div className="stat-label">الموظفون على رأس العمل</div>
        </div>

        <div className="stat-card accent">
          <div className="stat-card-icon">📍</div>
          <div className="stat-value">{stats.present_today} حاضر</div>
          <div className="stat-label">حضور اليوم في المواقع والمقر</div>
        </div>
      </div>

      <div className="page-header">
        <div className="page-header-left">
          <div className="page-title">👨‍💼 شؤون الموظفين وهيكلة الأجور</div>
        </div>
        <div className="page-header-actions">
          {activeTab === 'employees' && (
            <button onClick={() => setShowAddEmployeeModal(true)} className="btn btn-primary">
              + إضافة موظف جديد
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button
          onClick={() => setActiveTab('employees')}
          className={`tab-btn ${activeTab === 'employees' ? 'active' : ''}`}
        >
          👨‍💼 دليل الموظفين ({employees.length})
        </button>
        <button
          onClick={() => setActiveTab('payroll')}
          className={`tab-btn ${activeTab === 'payroll' ? 'active' : ''}`}
        >
          💳 مسير الرواتب الشهري ({payroll.length})
        </button>
      </div>

      {/* Tab 1: Employees Directory */}
      {activeTab === 'employees' && (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>كود الموظف</th>
                <th>الاسم الكامل</th>
                <th>المسمى الوظيفي</th>
                <th>القسم</th>
                <th>الراتب الأساسي</th>
                <th>رقم الهاتف</th>
                <th>الحالة</th>
                <th>الملف</th>
              </tr>
            </thead>
            <tbody>
              {employees.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: '3rem' }}>
                    <div className="empty-state">
                      <div className="empty-state-icon">👨‍💼</div>
                      <div className="empty-state-title">لا يوجد موظفون مسجلون</div>
                    </div>
                  </td>
                </tr>
              ) : (
                employees.map(emp => (
                  <tr key={emp.id}>
                    <td style={{ fontWeight: 700, color: 'var(--brand-primary-light)' }}>{emp.employee_code}</td>
                    <td style={{ fontWeight: 700 }}>
                      <Link href={`/hr/employees/${emp.id}`} style={{ color: '#fff', textDecoration: 'none' }}>
                        {emp.full_name}
                      </Link>
                    </td>
                    <td>{emp.job_title}</td>
                    <td>{emp.department || 'عام'}</td>
                    <td style={{ fontWeight: 700 }}>{formatMoney(emp.basic_salary)}</td>
                    <td>{emp.phone || '-'}</td>
                    <td>
                      <span className={`badge ${emp.status === 'active' ? 'badge-success' : 'badge-danger'}`}>
                        {emp.status === 'active' ? 'نشط' : emp.status}
                      </span>
                    </td>
                    <td>
                      <Link href={`/hr/employees/${emp.id}`} className="btn btn-outline btn-sm">
                        الملف الوظيفي ←
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 2: Payroll */}
      {activeTab === 'payroll' && (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>الموظف</th>
                <th>شهر الاستحقاق</th>
                <th>الراتب الأساسي</th>
                <th>البدلات</th>
                <th>الإضافي والمكافآت</th>
                <th>الاستقطاعات والخصومات</th>
                <th>الصافي المستحق للصرف</th>
                <th>حالة الصرف</th>
              </tr>
            </thead>
            <tbody>
              {payroll.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: '3rem' }}>
                    <div className="empty-state">
                      <div className="empty-state-icon">💳</div>
                      <div className="empty-state-title">لا توجد مسيرات رواتب مسجلة لهذا الشهر</div>
                    </div>
                  </td>
                </tr>
              ) : (
                payroll.map(p => (
                  <tr key={p.id}>
                    <td style={{ fontWeight: 700 }}>{p.employee?.full_name}</td>
                    <td>{p.payroll_month}</td>
                    <td>{formatMoney(p.basic_salary)}</td>
                    <td>{formatMoney(p.allowances)}</td>
                    <td style={{ color: '#10b981' }}>+{formatMoney(p.overtime_amount + p.bonuses)}</td>
                    <td style={{ color: '#ef4444' }}>-{formatMoney(p.deductions + p.penalties)}</td>
                    <td style={{ fontWeight: 800, color: '#10b981', fontSize: '1rem' }}>{formatMoney(p.net_salary)}</td>
                    <td>
                      <span className="badge badge-warning">معتمد</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Employee Modal */}
      {showAddEmployeeModal && (
        <div className="modal-overlay">
          <div className="modal modal-lg">
            <div className="modal-header">
              <div className="modal-title">👨‍💼 إضافة موظف جديد للنظام</div>
              <button onClick={() => setShowAddEmployeeModal(false)} className="btn-icon btn-ghost">✕</button>
            </div>
            <form onSubmit={handleCreateEmployee}>
              <div className="modal-body">
                <div className="form-grid form-grid-2">
                  <div className="form-group">
                    <label className="form-label required">الاسم الكامل للموظف</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      placeholder="الاسم الرباعي"
                      value={employeeForm.data.full_name}
                      onChange={e => employeeForm.setData('full_name', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label required">المسمى الوظيفي</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      placeholder="مثال: مهندس موقع / محاسب / مدير مشروعات"
                      value={employeeForm.data.job_title}
                      onChange={e => employeeForm.setData('job_title', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">القسم / الإدارة</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="مثال: التنفيذ والمشاريع / المالية"
                      value={employeeForm.data.department}
                      onChange={e => employeeForm.setData('department', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label required">الراتب الأساسي (ج.م)</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      className="form-control"
                      placeholder="0.00"
                      value={employeeForm.data.basic_salary}
                      onChange={e => employeeForm.setData('basic_salary', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">رقم الهاتف</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="010..."
                      value={employeeForm.data.phone}
                      onChange={e => employeeForm.setData('phone', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">البريد الإلكتروني</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="name@alrayeq.com"
                      value={employeeForm.data.email}
                      onChange={e => employeeForm.setData('email', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setShowAddEmployeeModal(false)} className="btn btn-outline">إلغاء</button>
                <button type="submit" disabled={employeeForm.processing} className="btn btn-primary">
                  حفظ الموظف ←
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
