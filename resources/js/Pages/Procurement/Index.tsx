import { useState, FormEvent } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AppLayout from '@/Components/AppLayout';
import toast from 'react-hot-toast';

interface ProcurementProps {
  requests: any[];
  submittals: any[];
  warehouses: any[];
  inventory_items: any[];
  catalog_items: any[];
  projects: any[];
}

export default function ProcurementIndex({ requests, submittals, warehouses, inventory_items, catalog_items, projects }: ProcurementProps) {
  const [activeTab, setActiveTab] = useState<'requests' | 'submittals' | 'inventory'>('requests');
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [showSubmittalModal, setShowSubmittalModal] = useState(false);

  // Request form
  const requestForm = useForm({
    project_id: '',
    warehouse_id: '',
    required_date: '',
    priority: 'normal',
    notes: '',
    items: [
      { description: '', unit: 'عدد', requested_quantity: 1, unit_cost: 0, item_catalog_id: '' }
    ]
  });

  // Submittal form
  const submittalForm = useForm({
    project_id: '',
    item_description: '',
    brand: '',
    model: '',
    origin: '',
    consultant_name: '',
    submitted_date: '',
    comments: '',
  });

  const handleCreateRequest = (e: FormEvent) => {
    e.preventDefault();
    requestForm.post('/procurement/requests', {
      onSuccess: () => {
        toast.success('تم رفع طلب المواد بنجاح');
        setShowRequestModal(false);
        requestForm.reset();
      }
    });
  };

  const handleCreateSubmittal = (e: FormEvent) => {
    e.preventDefault();
    submittalForm.post('/procurement/submittals', {
      onSuccess: () => {
        toast.success('تم تسجيل اعتماد المواد (Submittal) بنجاح');
        setShowSubmittalModal(false);
        submittalForm.reset();
      }
    });
  };

  return (
    <AppLayout title="المشتريات والمخازن واعتمادات المواد" subtitle="طلبات الموقع، اعتمادات الاستشاري، وجرد المستودعات" icon="📦">
      <Head title="المشتريات والمخازن - الرايق ERP" />

      <div className="page-header">
        <div className="page-header-left">
          <div className="page-title">📦 سلاسل الإمداد والتوريدات والمستودعات</div>
          <div className="page-description">إدارة مشتريات المشاريع ومخازن المواقع والمطابقة الفنية</div>
        </div>
        <div className="page-header-actions">
          {activeTab === 'requests' && (
            <button onClick={() => setShowRequestModal(true)} className="btn btn-primary">
              + إنشاء طلب مواد جديد (MR)
            </button>
          )}
          {activeTab === 'submittals' && (
            <button onClick={() => setShowSubmittalModal(true)} className="btn btn-primary">
              + إضافة اعتماد استشاري (Submittal)
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button
          onClick={() => setActiveTab('requests')}
          className={`tab-btn ${activeTab === 'requests' ? 'active' : ''}`}
        >
          📝 طلبات المواد والتوريد ({requests.length})
        </button>
        <button
          onClick={() => setActiveTab('submittals')}
          className={`tab-btn ${activeTab === 'submittals' ? 'active' : ''}`}
        >
          📋 اعتمادات الاستشاري ({submittals.length})
        </button>
        <button
          onClick={() => setActiveTab('inventory')}
          className={`tab-btn ${activeTab === 'inventory' ? 'active' : ''}`}
        >
          🏢 جرد ومخازن المواقع ({inventory_items.length})
        </button>
      </div>

      {/* Tab 1: Requests */}
      {activeTab === 'requests' && (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>رقم الطلب</th>
                <th>المشروع</th>
                <th>تاريخ الطلب</th>
                <th>الأولوية</th>
                <th>مقدم الطلب</th>
                <th>الحالة</th>
              </tr>
            </thead>
            <tbody>
              {requests.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '3rem' }}>
                    <div className="empty-state">
                      <div className="empty-state-icon">📦</div>
                      <div className="empty-state-title">لا توجد طلبات مواد حالياً</div>
                    </div>
                  </td>
                </tr>
              ) : (
                requests.map(r => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 700, color: 'var(--brand-primary-light)' }}>{r.request_number}</td>
                    <td style={{ fontWeight: 600 }}>{r.project?.name}</td>
                    <td>{r.request_date || new Date(r.created_at).toLocaleDateString('ar-EG')}</td>
                    <td>
                      <span className={`badge ${r.priority === 'urgent' ? 'badge-danger' : 'badge-primary'}`}>
                        {r.priority === 'urgent' ? 'عاجل جداً' : 'عادي'}
                      </span>
                    </td>
                    <td>{r.requester?.full_name || 'مهندس الموقع'}</td>
                    <td>
                      <span className={`badge ${r.status === 'approved' ? 'badge-success' : 'badge-warning'}`}>
                        {r.status === 'approved' ? 'معتمد' : 'قيد المراجعة'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 2: Submittals */}
      {activeTab === 'submittals' && (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>رقم الاعتماد</th>
                <th>المشروع</th>
                <th>توصيف البند والمعدة</th>
                <th>الماركة / الموديل</th>
                <th>بلد المنشأ</th>
                <th>الاستشاري</th>
                <th>الحالة</th>
              </tr>
            </thead>
            <tbody>
              {submittals.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '3rem' }}>
                    <div className="empty-state">
                      <div className="empty-state-icon">📋</div>
                      <div className="empty-state-title">لا توجد اعتمادات مواد مسجلة</div>
                    </div>
                  </td>
                </tr>
              ) : (
                submittals.map(s => (
                  <tr key={s.id}>
                    <td style={{ fontWeight: 700, color: 'var(--brand-primary-light)' }}>{s.submittal_number}</td>
                    <td style={{ fontWeight: 600 }}>{s.project?.name}</td>
                    <td>{s.item_description}</td>
                    <td>{s.brand || s.model || '-'}</td>
                    <td>{s.origin || '-'}</td>
                    <td>{s.consultant_name || 'استشاري المشروع'}</td>
                    <td>
                      <span className={`badge ${s.status === 'approved' ? 'badge-success' : 'badge-warning'}`}>
                        {s.status === 'approved' ? 'معتمد من الاستشاري' : 'قيد الاعتماد'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 3: Inventory */}
      {activeTab === 'inventory' && (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>المستودع / الموقع</th>
                <th>كود الصنف</th>
                <th>اسم الصنف والمواصفة</th>
                <th>الوحدة</th>
                <th>الرصيد الفعلي الحالي</th>
                <th>الحد الأدنى للطلب</th>
              </tr>
            </thead>
            <tbody>
              {inventory_items.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '3rem' }}>
                    <div className="empty-state">
                      <div className="empty-state-icon">🏢</div>
                      <div className="empty-state-title">لا توجد أصناف في المستودع</div>
                    </div>
                  </td>
                </tr>
              ) : (
                inventory_items.map(item => (
                  <tr key={item.id}>
                    <td style={{ fontWeight: 600 }}>{item.warehouse?.name || 'المستودع الرئيسي'}</td>
                    <td style={{ fontWeight: 700, color: 'var(--brand-primary-light)' }}>{item.item_code || '-'}</td>
                    <td>{item.description}</td>
                    <td>{item.unit}</td>
                    <td style={{ fontWeight: 800, color: '#10b981' }}>{item.current_quantity}</td>
                    <td>{item.min_quantity}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* New Request Modal */}
      {showRequestModal && (
        <div className="modal-overlay">
          <div className="modal modal-lg">
            <div className="modal-header">
              <div className="modal-title">📦 إنشاء طلب مواد ومهمات موقع (Material Request)</div>
              <button onClick={() => setShowRequestModal(false)} className="btn-icon btn-ghost">✕</button>
            </div>
            <form onSubmit={handleCreateRequest}>
              <div className="modal-body">
                <div className="form-grid form-grid-2" style={{ marginBottom: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label required">المشروع</label>
                    <select
                      required
                      className="form-control"
                      value={requestForm.data.project_id}
                      onChange={e => requestForm.setData('project_id', e.target.value)}
                    >
                      <option value="">-- اختر المشروع --</option>
                      {projects.map(p => (
                        <option key={p.id} value={p.id}>{p.name} ({p.code})</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">الأولوية</label>
                    <select
                      className="form-control"
                      value={requestForm.data.priority}
                      onChange={e => requestForm.setData('priority', e.target.value)}
                    >
                      <option value="normal">عادي</option>
                      <option value="urgent">عاجل جداً (توريد فوري)</option>
                    </select>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label required">وصف المواد المطلوبة والكميات</label>
                  <textarea
                    required
                    rows={3}
                    className="form-control"
                    placeholder="مثال: عدد 50 ماسورة 2 بوصة مع لوازمها..."
                    value={requestForm.data.items[0]?.description}
                    onChange={e => {
                      const items = [...requestForm.data.items];
                      items[0].description = e.target.value;
                      requestForm.setData('items', items);
                    }}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">ملاحظات للمشتريات</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="ملاحظات التسليم والموقع..."
                    value={requestForm.data.notes}
                    onChange={e => requestForm.setData('notes', e.target.value)}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setShowRequestModal(false)} className="btn btn-outline">إلغاء</button>
                <button type="submit" disabled={requestForm.processing} className="btn btn-primary">
                  {requestForm.processing ? 'جاري الإرسال...' : 'تقديم طلب المواد ←'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* New Submittal Modal */}
      {showSubmittalModal && (
        <div className="modal-overlay">
          <div className="modal modal-lg">
            <div className="modal-header">
              <div className="modal-title">📋 تسجيل اعتماد مواد للاستشاري (Submittal)</div>
              <button onClick={() => setShowSubmittalModal(false)} className="btn-icon btn-ghost">✕</button>
            </div>
            <form onSubmit={handleCreateSubmittal}>
              <div className="modal-body">
                <div className="form-grid form-grid-2">
                  <div className="form-group">
                    <label className="form-label required">المشروع</label>
                    <select
                      required
                      className="form-control"
                      value={submittalForm.data.project_id}
                      onChange={e => submittalForm.setData('project_id', e.target.value)}
                    >
                      <option value="">-- اختر المشروع --</option>
                      {projects.map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label required">اسم الصنف والمعدة</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      placeholder="مثال: طلمبة حريق ديزل 750 GPM"
                      value={submittalForm.data.item_description}
                      onChange={e => submittalForm.setData('item_description', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">الماركة (Brand)</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="مثال: Patterson / Grundfos"
                      value={submittalForm.data.brand}
                      onChange={e => submittalForm.setData('brand', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">بلد المنشأ</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="مثال: الولايات المتحدة الأمريكية"
                      value={submittalForm.data.origin}
                      onChange={e => submittalForm.setData('origin', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setShowSubmittalModal(false)} className="btn btn-outline">إلغاء</button>
                <button type="submit" disabled={submittalForm.processing} className="btn btn-primary">
                  {submittalForm.processing ? 'جاري الحفظ...' : 'حفظ الاعتماد ←'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
