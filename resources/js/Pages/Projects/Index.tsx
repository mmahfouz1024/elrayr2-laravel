import { useState, FormEvent } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AppLayout from '@/Components/AppLayout';
import toast from 'react-hot-toast';

interface Project {
  id: string;
  name: string;
  code: string;
  client_name: string;
  client_contact?: string;
  location?: string;
  start_date?: string;
  end_date?: string;
  contract_value: number;
  status: string;
  description?: string;
  manager?: { id: string; full_name: string };
  site_engineer?: { id: string; full_name: string };
  phases?: any[];
}

interface ProjectsProps {
  projects: Project[];
  users: Array<{ id: string; full_name: string; role: string }>;
}

const statusLabels: Record<string, string> = {
  active: 'نشط / جاري التنفيذ',
  completed: 'مكتمل ومُسلّم',
  suspended: 'متوقف مؤقتاً',
  tender: 'مرحلة التسعير / مناقصة'
};

const statusBadge: Record<string, string> = {
  active: 'badge-success',
  completed: 'badge-primary',
  suspended: 'badge-warning',
  tender: 'badge-purple'
};

export default function ProjectsIndex({ projects, users }: ProjectsProps) {
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);

  const { data, setData, post, processing, reset, errors } = useForm({
    name: '',
    code: '',
    client_name: '',
    client_contact: '',
    location: '',
    start_date: '',
    end_date: '',
    contract_value: '',
    payment_type: 'once',
    status: 'active',
    project_manager_id: '',
    site_engineer_id: '',
    description: '',
  });

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('ar-EG', {
      style: 'currency',
      currency: 'EGP',
      maximumFractionDigits: 0
    }).format(amount || 0);
  };

  const filteredProjects = projects.filter(p => {
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    const matchesSearch = !searchQuery || 
      p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.code?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.client_name?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleOpenCreate = () => {
    reset();
    setData('code', 'PRJ-' + new Date().getFullYear() + '-' + String(projects.length + 1).padStart(3, '0'));
    setShowModal(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    post('/projects', {
      onSuccess: () => {
        toast.success('تم إنشاء المشروع بنجاح');
        setShowModal(false);
        reset();
      },
      onError: () => {
        toast.error('يرجى التحقق من صحة البيانات المدخلة');
      }
    });
  };

  return (
    <AppLayout title="إدارة المشاريع والتنفيذ" subtitle="متابعة مراحل التنفيذ، نسب الإنجاز، والتكاليف الفعلية" icon="🏗️">
      <Head title="المشاريع - الرايق ERP" />

      {/* Page Header */}
      <div className="page-header">
        <div className="page-header-left">
          <div className="page-title">🏗️ سجل المشاريع والعمليات</div>
          <div className="page-description">إدارة مشروعات الكهروميكانيكا ومكافحة الحريق والشبكات</div>
        </div>
        <div className="page-header-actions">
          <button onClick={handleOpenCreate} className="btn btn-primary">
            <span>+ إضافة مشروع جديد</span>
          </button>
        </div>
      </div>

      {/* Filters and Search Bar */}
      <div className="filter-bar">
        <div className="search-input-wrapper">
          <input
            type="text"
            className="search-input"
            placeholder="بحث برقم المشروع، الاسم، أو العميل..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
          <span className="search-icon">🔍</span>
        </div>

        <div className="tabs" style={{ marginBottom: 0 }}>
          <button
            onClick={() => setStatusFilter('all')}
            className={`tab-btn ${statusFilter === 'all' ? 'active' : ''}`}
          >
            الكل ({projects.length})
          </button>
          <button
            onClick={() => setStatusFilter('active')}
            className={`tab-btn ${statusFilter === 'active' ? 'active' : ''}`}
          >
            الجارية ({projects.filter(p => p.status === 'active').length})
          </button>
          <button
            onClick={() => setStatusFilter('tender')}
            className={`tab-btn ${statusFilter === 'tender' ? 'active' : ''}`}
          >
            المناقصات ({projects.filter(p => p.status === 'tender').length})
          </button>
          <button
            onClick={() => setStatusFilter('completed')}
            className={`tab-btn ${statusFilter === 'completed' ? 'active' : ''}`}
          >
            المكتملة ({projects.filter(p => p.status === 'completed').length})
          </button>
        </div>
      </div>

      {/* Projects Grid / Table */}
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>كود المشروع</th>
              <th>اسم المشروع والوصف</th>
              <th>العميل</th>
              <th>الموقع</th>
              <th>القيمة التعاقدية</th>
              <th>مدير المشروع</th>
              <th>الحالة</th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {filteredProjects.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', padding: '3rem' }}>
                  <div className="empty-state">
                    <div className="empty-state-icon">🏗️</div>
                    <div className="empty-state-title">لا توجد مشاريع مطابقة</div>
                    <div className="empty-state-description">يمكنك إضافة مشروع جديد أو تغيير شروط البحث</div>
                  </div>
                </td>
              </tr>
            ) : (
              filteredProjects.map(p => (
                <tr key={p.id}>
                  <td style={{ fontWeight: 700, color: 'var(--brand-primary-light)' }}>
                    {p.code}
                  </td>
                  <td>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                      <Link href={`/projects/${p.id}`} style={{ color: '#fff', textDecoration: 'none' }}>
                        {p.name}
                      </Link>
                    </div>
                    {p.description && (
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                        {p.description.substring(0, 50)}...
                      </div>
                    )}
                  </td>
                  <td>{p.client_name}</td>
                  <td>{p.location || 'غير محدد'}</td>
                  <td style={{ fontWeight: 700, color: '#10b981' }}>
                    {formatMoney(p.contract_value)}
                  </td>
                  <td>{p.manager?.full_name || 'غير محدد'}</td>
                  <td>
                    <span className={`badge ${statusBadge[p.status] || 'badge-muted'}`}>
                      {statusLabels[p.status] || p.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <Link href={`/projects/${p.id}`} className="btn btn-outline btn-sm">
                        تفاصيل المشروع ←
                      </Link>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Create Project Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal modal-lg">
            <div className="modal-header">
              <div className="modal-title">🏗️ إضافة مشروع جديد للنظام</div>
              <button onClick={() => setShowModal(false)} className="btn-icon btn-ghost">✕</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-grid form-grid-2">
                  <div className="form-group">
                    <label className="form-label required">اسم المشروع</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      placeholder="مثال: شبكات مكافحة حريق مول التجمع"
                      value={data.name}
                      onChange={e => setData('name', e.target.value)}
                    />
                    {errors.name && <span className="text-danger text-xs">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label required">كود المشروع</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      value={data.code}
                      onChange={e => setData('code', e.target.value)}
                    />
                    {errors.code && <span className="text-danger text-xs">{errors.code}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label required">اسم العميل / المالك</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      placeholder="اسم الجهة المالكة أو العميل الرئيسي"
                      value={data.client_name}
                      onChange={e => setData('client_name', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">بيانات التواصل للعميل</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="رقم الهاتف أو البريد"
                      value={data.client_contact}
                      onChange={e => setData('client_contact', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">موقع المشروع</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="المدينة / المنطقة / الحي"
                      value={data.location}
                      onChange={e => setData('location', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label required">قيمة العقد (ج.م)</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      className="form-control"
                      placeholder="0.00"
                      value={data.contract_value}
                      onChange={e => setData('contract_value', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">تاريخ البداية المتوقع</label>
                    <input
                      type="date"
                      className="form-control"
                      value={data.start_date}
                      onChange={e => setData('start_date', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">تاريخ التسليم النهائي</label>
                    <input
                      type="date"
                      className="form-control"
                      value={data.end_date}
                      onChange={e => setData('end_date', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">مدير المشروع</label>
                    <select
                      className="form-control"
                      value={data.project_manager_id}
                      onChange={e => setData('project_manager_id', e.target.value)}
                    >
                      <option value="">-- اختر مدير المشروع --</option>
                      {users.map(u => (
                        <option key={u.id} value={u.id}>{u.full_name} ({u.role})</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">مهندس الموقع الميداني</label>
                    <select
                      className="form-control"
                      value={data.site_engineer_id}
                      onChange={e => setData('site_engineer_id', e.target.value)}
                    >
                      <option value="">-- اختر مهندس الموقع --</option>
                      {users.map(u => (
                        <option key={u.id} value={u.id}>{u.full_name} ({u.role})</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group" style={{ marginTop: '1rem' }}>
                  <label className="form-label">وصف ونطاق أعمال المشروع (Scope of Work)</label>
                  <textarea
                    className="form-control"
                    rows={3}
                    placeholder="تفاصيل أعمال الشبكات، المعدات، غرف الطلمبات، متطلبات الدفاع المدني..."
                    value={data.description}
                    onChange={e => setData('description', e.target.value)}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-outline">
                  إلغاء
                </button>
                <button type="submit" disabled={processing} className="btn btn-primary">
                  {processing ? 'جاري الحفظ...' : 'حفظ المشروع والبدء ←'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
