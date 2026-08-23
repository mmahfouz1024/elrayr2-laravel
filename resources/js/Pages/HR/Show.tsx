import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Components/AppLayout';

interface EmployeeShowProps {
  employee: any;
}

export default function EmployeeShow({ employee }: EmployeeShowProps) {
  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('ar-EG', {
      style: 'currency',
      currency: 'EGP',
      maximumFractionDigits: 0
    }).format(amount || 0);
  };

  return (
    <AppLayout title={employee.full_name} subtitle={`كود الموظف: ${employee.employee_code} • ${employee.job_title}`} icon="👨‍💼">
      <Head title={`${employee.full_name} - الملف الوظيفي`} />

      <div className="dashboard-grid-1-1" style={{ marginBottom: '1.5rem' }}>
        {/* Profile Card */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">👤 البيانات الشخصية والتعاقدية</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
              <span style={{ color: 'var(--text-muted)' }}>المسمى الوظيفي</span>
              <span style={{ fontWeight: 700 }}>{employee.job_title}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
              <span style={{ color: 'var(--text-muted)' }}>القسم / الإدارة</span>
              <span style={{ fontWeight: 700 }}>{employee.department || 'عام'}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
              <span style={{ color: 'var(--text-muted)' }}>الراتب الأساسي</span>
              <span style={{ fontWeight: 800, color: '#10b981' }}>{formatMoney(employee.basic_salary)}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
              <span style={{ color: 'var(--text-muted)' }}>رقم الهاتف</span>
              <span>{employee.phone || '-'}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
              <span style={{ color: 'var(--text-muted)' }}>البريد الإلكتروني</span>
              <span>{employee.email || '-'}</span>
            </div>
          </div>
        </div>

        {/* Attendance Summary */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">📍 سجل الحضور الأخير</div>
          </div>

          <div className="table-wrapper" style={{ maxHeight: '280px' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>التاريخ</th>
                  <th>الحالة</th>
                  <th>ساعات العمل</th>
                  <th>الإضافي</th>
                </tr>
              </thead>
              <tbody>
                {employee.attendance_logs?.length === 0 ? (
                  <tr>
                    <td colSpan={4} style={{ textAlign: 'center', padding: '2rem' }}>لا توجد سجلات حضور مسجلة</td>
                  </tr>
                ) : (
                  employee.attendance_logs?.map((log: any) => (
                    <tr key={log.id}>
                      <td>{log.log_date}</td>
                      <td>
                        <span className={`badge ${log.status === 'present' ? 'badge-success' : 'badge-danger'}`}>
                          {log.status === 'present' ? 'حاضر' : 'غائب'}
                        </span>
                      </td>
                      <td>{log.work_hours} س</td>
                      <td>{log.overtime_hours > 0 ? `${log.overtime_hours} س` : '-'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
