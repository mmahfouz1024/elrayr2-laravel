import { useState, FormEvent } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AppLayout from '@/Components/AppLayout';
import toast from 'react-hot-toast';

interface SettingsProps {
  company: any;
  settings: Record<string, string>;
  users: any[];
}

export default function SettingsIndex({ company, settings, users }: SettingsProps) {
  const [activeTab, setActiveTab] = useState<'company' | 'defaults' | 'users'>('company');
  const [showAddUserModal, setShowAddUserModal] = useState(false);

  const companyForm = useForm({
    name_ar: company?.name_ar || 'شركة الرايق للمقاولات الكهروميكانيكية',
    name_en: company?.name_en || 'Al-Rayeq Electromechanical Contracting Co.',
    cr_number: company?.cr_number || '1010894523',
    vat_number: company?.vat_number || '300984756200003',
    address: company?.address || 'القاهرة، التجمع الخامس - مصر',
    phone: company?.phone || '+20 100 889 9772',
    email: company?.email || 'contact@alrayeq-eg.com',
  });

  const defaultsForm = useForm({
    vat_percentage: settings?.vat_percentage || 14,
    retention_percentage: settings?.retention_percentage || 5,
    advance_payment_percentage: settings?.advance_payment_percentage || 10,
  });

  const userForm = useForm({
    full_name: '',
    email: '',
    role: 'engineer',
    phone: '',
    password: '',
  });

  const handleUpdateCompany = (e: FormEvent) => {
    e.preventDefault();
    companyForm.post('/settings/company', {
      onSuccess: () => toast.success('تم حفظ بيانات الشركة بنجاح')
    });
  };

  const handleUpdateDefaults = (e: FormEvent) => {
    e.preventDefault();
    defaultsForm.post('/settings/defaults', {
      onSuccess: () => toast.success('تم حفظ الإعدادات الافتراضية بنجاح')
    });
  };

  const handleCreateUser = (e: FormEvent) => {
    e.preventDefault();
    userForm.post('/settings/users', {
      onSuccess: () => {
        toast.success('تمت إضافة المستخدم بنجاح');
        setShowAddUserModal(false);
        userForm.reset();
      }
    });
  };

  return (
    <AppLayout title="الإعدادات العامة وإدارة الصلاحيات" subtitle="بيانات الشركة، النسب الافتراضية، وحسابات المستخدمين" icon="⚙️">
      <Head title="إعدادات النظام - الرايق ERP" />

      {/* Tabs */}
      <div className="tabs">
        <button
          onClick={() => setActiveTab('company')}
          className={`tab-btn ${activeTab === 'company' ? 'active' : ''}`}
        >
          🏢 الملف التعريفي للشركة
        </button>
        <button
          onClick={() => setActiveTab('defaults')}
          className={`tab-btn ${activeTab === 'defaults' ? 'active' : ''}`}
        >
          ⚙️ الثوابت والنسب المالية الافتراضية
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
        >
          👥 المستخدمون والصلاحيات ({users.length})
        </button>
      </div>

      {/* Tab 1: Company Profile */}
      {activeTab === 'company' && (
        <div className="card">
          <div className="card-header">
            <div className="card-title">🏢 بيانات الشركة الرسمية والترويسة</div>
          </div>

          <form onSubmit={handleUpdateCompany}>
            <div className="form-grid form-grid-2">
              <div className="form-group">
                <label className="form-label required">اسم الشركة باللغة العربية</label>
                <input
                  type="text"
                  required
                  className="form-control"
                  value={companyForm.data.name_ar}
                  onChange={e => companyForm.setData('name_ar', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">اسم الشركة باللغة الإنجليزية</label>
                <input
                  type="text"
                  className="form-control"
                  value={companyForm.data.name_en}
                  onChange={e => companyForm.setData('name_en', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">رقم السجل التجاري (CR Number)</label>
                <input
                  type="text"
                  className="form-control"
                  value={companyForm.data.cr_number}
                  onChange={e => companyForm.setData('cr_number', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">الرقم الضريبي / القيمة المضافة (VAT)</label>
                <input
                  type="text"
                  className="form-control"
                  value={companyForm.data.vat_number}
                  onChange={e => companyForm.setData('vat_number', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">رقم الهاتف الرسمي</label>
                <input
                  type="text"
                  className="form-control"
                  value={companyForm.data.phone}
                  onChange={e => companyForm.setData('phone', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">البريد الإلكتروني الرسمي</label>
                <input
                  type="email"
                  className="form-control"
                  value={companyForm.data.email}
                  onChange={e => companyForm.setData('email', e.target.value)}
                />
              </div>
            </div>

            <div className="form-group" style={{ marginTop: '1rem' }}>
              <label className="form-label">العنوان الرئيسي للمقر</label>
              <input
                type="text"
                className="form-control"
                value={companyForm.data.address}
                onChange={e => companyForm.setData('address', e.target.value)}
              />
            </div>

            <div style={{ marginTop: '1.5rem', textAlign: 'left' }}>
              <button type="submit" disabled={companyForm.processing} className="btn btn-primary">
                حفظ بيانات الشركة ←
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tab 2: System Defaults */}
      {activeTab === 'defaults' && (
        <div className="card">
          <div className="card-header">
            <div className="card-title">⚙️ النسب والضرائب الافتراضية للنظام</div>
          </div>

          <form onSubmit={handleUpdateDefaults}>
            <div className="form-grid form-grid-3">
              <div className="form-group">
                <label className="form-label required">نسبة ضريبة القيمة المضافة (%)</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  className="form-control"
                  value={defaultsForm.data.vat_percentage}
                  onChange={e => defaultsForm.setData('vat_percentage', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label required">نسبة تأمين حسن التنفيذ (%)</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  className="form-control"
                  value={defaultsForm.data.retention_percentage}
                  onChange={e => defaultsForm.setData('retention_percentage', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">نسبة الدفعة المقدمة الافتراضية (%)</label>
                <input
                  type="number"
                  step="0.1"
                  className="form-control"
                  value={defaultsForm.data.advance_payment_percentage}
                  onChange={e => defaultsForm.setData('advance_payment_percentage', e.target.value)}
                />
              </div>
            </div>

            <div style={{ marginTop: '1.5rem', textAlign: 'left' }}>
              <button type="submit" disabled={defaultsForm.processing} className="btn btn-primary">
                حفظ النسب الافتراضية ←
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tab 3: Users */}
      {activeTab === 'users' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
            <button onClick={() => setShowAddUserModal(true)} className="btn btn-primary">
              + إضافة مستخدم جديد للنظام
            </button>
          </div>

          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>اسم المستخدم</th>
                  <th>البريد الإلكتروني</th>
                  <th>الدور الوظيفي والصلاحيات</th>
                  <th>رقم الهاتف</th>
                  <th>الحالة</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id}>
                    <td style={{ fontWeight: 700 }}>{u.full_name}</td>
                    <td>{u.email}</td>
                    <td>
                      <span className={`badge ${u.role === 'admin' ? 'badge-primary' : 'badge-warning'}`}>
                        {u.role === 'admin' ? 'مدير النظام (كامل الصلاحيات)' : u.role}
                      </span>
                    </td>
                    <td>{u.phone || '-'}</td>
                    <td>
                      <span className="badge badge-success">نشط</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {showAddUserModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <div className="modal-title">👥 إضافة مستخدم جديد للنظام</div>
              <button onClick={() => setShowAddUserModal(false)} className="btn-icon btn-ghost">✕</button>
            </div>
            <form onSubmit={handleCreateUser}>
              <div className="modal-body">
                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label required">الاسم الكامل</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    placeholder="الاسم الرباعي"
                    value={userForm.data.full_name}
                    onChange={e => userForm.setData('full_name', e.target.value)}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label required">البريد الإلكتروني</label>
                  <input
                    type="email"
                    required
                    className="form-control"
                    placeholder="user@alrayeq.com"
                    value={userForm.data.email}
                    onChange={e => userForm.setData('email', e.target.value)}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label required">الدور الوظيفي (Role)</label>
                  <select
                    required
                    className="form-control"
                    value={userForm.data.role}
                    onChange={e => userForm.setData('role', e.target.value)}
                  >
                    <option value="admin">مدير عام / مدير نظام (كامل الصلاحيات)</option>
                    <option value="engineer">مهندس موقع / مشروعات</option>
                    <option value="accountant">محاسب مالي</option>
                    <option value="store_keeper">أمين مخزن</option>
                    <option value="hr">مسؤول موارد بشرية</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label required">كلمة المرور</label>
                  <input
                    type="password"
                    required
                    className="form-control"
                    placeholder="••••••••"
                    value={userForm.data.password}
                    onChange={e => userForm.setData('password', e.target.value)}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setShowAddUserModal(false)} className="btn btn-outline">إلغاء</button>
                <button type="submit" disabled={userForm.processing} className="btn btn-primary">
                  حفظ المستخدم ←
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
