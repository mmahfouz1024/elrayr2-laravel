import { useState, FormEvent } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AppLayout from '@/Components/AppLayout';
import toast from 'react-hot-toast';

interface MaintenanceProps {
  contracts: any[];
  visits: any[];
  tickets: any[];
  projects: any[];
  engineers: any[];
}

export default function MaintenanceIndex({ contracts, visits, tickets, projects, engineers }: MaintenanceProps) {
  const [activeTab, setActiveTab] = useState<'tickets' | 'contracts' | 'visits'>('tickets');
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [showContractModal, setShowContractModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<any>(null);
  const [resolutionNotes, setResolutionNotes] = useState('');

  const ticketForm = useForm({
    project_id: '',
    reported_by_client: '',
    client_phone: '',
    system_type: 'شبكة مكافحة الحريق والمضخات',
    location: '',
    fault_description: '',
    priority: 'emergency',
    assigned_to: '',
  });

  const contractForm = useForm({
    project_id: '',
    client_name: '',
    system_type: 'صيانة دورية لمحطة الطلمبات وشبكة الرشاشات',
    contract_value: '',
    visits_per_year: 4,
    contact_person: '',
    contact_phone: '',
  });

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('ar-EG', {
      style: 'currency',
      currency: 'EGP',
      maximumFractionDigits: 0
    }).format(amount || 0);
  };

  const handleCreateTicket = (e: FormEvent) => {
    e.preventDefault();
    ticketForm.post('/maintenance/tickets', {
      onSuccess: () => {
        toast.success('تم فتح تذكرة البلاغ بنجاح');
        setShowTicketModal(false);
        ticketForm.reset();
      }
    });
  };

  const handleCreateContract = (e: FormEvent) => {
    e.preventDefault();
    contractForm.post('/maintenance/contracts', {
      onSuccess: () => {
        toast.success('تم تسجيل عقد الصيانة بنجاح');
        setShowContractModal(false);
        contractForm.reset();
      }
    });
  };

  const handleResolveTicket = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedTicket) return;

    router.post(`/maintenance/tickets/${selectedTicket.id}/resolve`, {
      resolution_notes: resolutionNotes,
    }, {
      onSuccess: () => {
        toast.success('تم إغلاق البلاغ بنجاح');
        setSelectedTicket(null);
        setResolutionNotes('');
      }
    });
  };

  return (
    <AppLayout title="الصيانة الدورية والتشغيل وبلاغات الطوارئ" subtitle="عقود الصيانة، تذاكر الأعطال، وجداول الزيارات الميدانية" icon="🔧">
      <Head title="الصيانة والتشغيل - الرايق ERP" />

      <div className="page-header">
        <div className="page-header-left">
          <div className="page-title">🔧 إدارة عقود الصيانة وبلاغات الطوارئ (Post-Handover)</div>
          <div className="page-description">متابعة الفحص الدوري لشبكات الإطفاء والإنذار وغرف المضخات</div>
        </div>
        <div className="page-header-actions">
          {activeTab === 'tickets' && (
            <button onClick={() => setShowTicketModal(true)} className="btn btn-danger">
              🚨 فتح بلاغ عطل / طوارئ
            </button>
          )}
          {activeTab === 'contracts' && (
            <button onClick={() => setShowContractModal(true)} className="btn btn-primary">
              + تسجيل عقد صيانة جديد
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button
          onClick={() => setActiveTab('tickets')}
          className={`tab-btn ${activeTab === 'tickets' ? 'active' : ''}`}
        >
          🚨 بلاغات الأعطال والطوارئ ({tickets.length})
        </button>
        <button
          onClick={() => setActiveTab('contracts')}
          className={`tab-btn ${activeTab === 'contracts' ? 'active' : ''}`}
        >
          📜 عقود الصيانة السنوية ({contracts.length})
        </button>
      </div>

      {/* Tab 1: Fault Tickets */}
      {activeTab === 'tickets' && (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>الموقع / المشروع</th>
                <th>مقدم البلاغ</th>
                <th>النظام المتأثر</th>
                <th>وصف العطل</th>
                <th>الأولوية</th>
                <th>الفني المعين</th>
                <th>الحالة والإجراء</th>
              </tr>
            </thead>
            <tbody>
              {tickets.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '3rem' }}>
                    <div className="empty-state">
                      <div className="empty-state-icon">🚨</div>
                      <div className="empty-state-title">لا توجد بلاغات طوارئ مفتوحة</div>
                    </div>
                  </td>
                </tr>
              ) : (
                tickets.map(t => (
                  <tr key={t.id}>
                    <td style={{ fontWeight: 700 }}>{t.project?.name || t.location || 'موقع خارجي'}</td>
                    <td>
                      <div>{t.reported_by_client}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t.client_phone}</div>
                    </td>
                    <td>{t.system_type}</td>
                    <td>{t.fault_description}</td>
                    <td>
                      <span className={`badge ${t.priority === 'emergency' ? 'badge-danger' : 'badge-warning'}`}>
                        {t.priority === 'emergency' ? 'طوارئ عاجلة' : t.priority}
                      </span>
                    </td>
                    <td>{t.technician?.full_name || 'قيد التعيين'}</td>
                    <td>
                      {t.status === 'open' ? (
                        <button
                          onClick={() => { setSelectedTicket(t); setResolutionNotes(''); }}
                          className="btn btn-success btn-sm"
                        >
                          ✓ إغلاق البلاغ
                        </button>
                      ) : (
                        <span className="badge badge-success">تم الحل والإغلاق</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 2: Maintenance Contracts */}
      {activeTab === 'contracts' && (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>اسم العميل</th>
                <th>المشروع</th>
                <th>نظام الصيانة</th>
                <th>قيمة العقد</th>
                <th>الزيارات السنوية</th>
                <th>مسؤول التواصل</th>
                <th>الحالة</th>
              </tr>
            </thead>
            <tbody>
              {contracts.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '3rem' }}>
                    <div className="empty-state">
                      <div className="empty-state-icon">📜</div>
                      <div className="empty-state-title">لا توجد عقود صيانة مسجلة</div>
                    </div>
                  </td>
                </tr>
              ) : (
                contracts.map(c => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 700 }}>{c.client_name}</td>
                    <td style={{ fontWeight: 600 }}>{c.project?.name || 'عقد مستقل'}</td>
                    <td>{c.system_type}</td>
                    <td style={{ fontWeight: 800, color: '#10b981' }}>{formatMoney(c.contract_value)}</td>
                    <td>{c.visits_per_year} زيارات/سنة</td>
                    <td>{c.contact_person} ({c.contact_phone})</td>
                    <td>
                      <span className="badge badge-success">ساري</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* New Ticket Modal */}
      {showTicketModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <div className="modal-title">🚨 فتح بلاغ عطل / طوارئ</div>
              <button onClick={() => setShowTicketModal(false)} className="btn-icon btn-ghost">✕</button>
            </div>
            <form onSubmit={handleCreateTicket}>
              <div className="modal-body">
                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label required">اسم مقدم البلاغ / المنشأة</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    placeholder="اسم العميل أو المبنى"
                    value={ticketForm.data.reported_by_client}
                    onChange={e => ticketForm.setData('reported_by_client', e.target.value)}
                  />
                </div>

                <div className="form-grid form-grid-2" style={{ marginBottom: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">رقم الهاتف</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="010..."
                      value={ticketForm.data.client_phone}
                      onChange={e => ticketForm.setData('client_phone', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">الأولوية</label>
                    <select
                      className="form-control"
                      value={ticketForm.data.priority}
                      onChange={e => ticketForm.setData('priority', e.target.value)}
                    >
                      <option value="emergency">🚨 طوارئ قصوى (تسريب / توقف طلمبة)</option>
                      <option value="high">عالية</option>
                      <option value="normal">عادية</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label required">شرح وتفاصيل العطل</label>
                  <textarea
                    required
                    rows={3}
                    className="form-control"
                    placeholder="مثال: تسريب مياه في محبس خط الرشاشات بالدور الثاني..."
                    value={ticketForm.data.fault_description}
                    onChange={e => ticketForm.setData('fault_description', e.target.value)}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setShowTicketModal(false)} className="btn btn-outline">إلغاء</button>
                <button type="submit" disabled={ticketForm.processing} className="btn btn-danger">
                  فتح البلاغ وإشعار الفريق ←
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Resolve Ticket Modal */}
      {selectedTicket && (
        <div className="modal-overlay">
          <div className="modal" style={{ maxWidth: '440px' }}>
            <div className="modal-header">
              <div className="modal-title">✓ إغلاق بلاغ العطل</div>
              <button onClick={() => setSelectedTicket(null)} className="btn-icon btn-ghost">✕</button>
            </div>
            <form onSubmit={handleResolveTicket}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label required">تقرير معالجة العطل وقطع الغيار</label>
                  <textarea
                    required
                    rows={3}
                    className="form-control"
                    placeholder="مثال: تم فحص المحبس وتغيير الجوان واختبار الضغط والتأكد من سلامة النظام..."
                    value={resolutionNotes}
                    onChange={e => setResolutionNotes(e.target.value)}
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" onClick={() => setSelectedTicket(null)} className="btn btn-outline">إلغاء</button>
                <button type="submit" className="btn btn-success">تأكيد الحل والإغلاق</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
