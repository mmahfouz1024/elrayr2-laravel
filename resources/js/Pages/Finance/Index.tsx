import { useState, FormEvent } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AppLayout from '@/Components/AppLayout';
import toast from 'react-hot-toast';

interface FinanceProps {
  client_ipcs: any[];
  expenses: any[];
  petty_cash_funds: any[];
  debts: any[];
  projects: any[];
  summary: {
    total_income: number;
    total_expenses: number;
    net_cash_flow: number;
    debts_receivable: number;
    debts_payable: number;
  };
}

export default function FinanceIndex({ client_ipcs, expenses, petty_cash_funds, debts, projects, summary }: FinanceProps) {
  const [activeTab, setActiveTab] = useState<'ipcs' | 'expenses' | 'petty_cash' | 'debts'>('ipcs');
  const [showIpcModal, setShowIpcModal] = useState(false);
  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [showPettyTxModal, setShowPettyTxModal] = useState(false);

  const ipcForm = useForm({
    project_id: '',
    ipc_number: '',
    period_from: '',
    period_to: '',
    requested_amount: '',
    approved_amount: '',
    notes: '',
  });

  const expenseForm = useForm({
    project_id: '',
    expense_category: 'مشتريات طارئة للموقع',
    description: '',
    amount: '',
    expense_date: '',
    paid_to: '',
    invoice_number: '',
  });

  const pettyForm = useForm({
    fund_id: '',
    transaction_type: 'expense',
    amount: '',
    description: '',
  });

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('ar-EG', {
      style: 'currency',
      currency: 'EGP',
      maximumFractionDigits: 0
    }).format(amount || 0);
  };

  const handleCreateIpc = (e: FormEvent) => {
    e.preventDefault();
    ipcForm.post('/finance/ipcs', {
      onSuccess: () => {
        toast.success('تم تسجيل مستخلص العميل وحساب الاستقطاعات بنجاح');
        setShowIpcModal(false);
        ipcForm.reset();
      }
    });
  };

  const handleCreateExpense = (e: FormEvent) => {
    e.preventDefault();
    expenseForm.post('/finance/expenses', {
      onSuccess: () => {
        toast.success('تم تسجيل المصروف بنجاح');
        setShowExpenseModal(false);
        expenseForm.reset();
      }
    });
  };

  const handleCreatePettyTx = (e: FormEvent) => {
    e.preventDefault();
    pettyForm.post('/finance/petty-cash', {
      onSuccess: () => {
        toast.success('تم تسجيل حركة العهدة النقدية بنجاح');
        setShowPettyTxModal(false);
        pettyForm.reset();
      }
    });
  };

  return (
    <AppLayout title="المالية، المستخلصات، والتدفقات النقدية" subtitle="مستخلصات المالك، المصروفات، والعهد النقدية" icon="💰">
      <Head title="المالية والمستخلصات - الرايق ERP" />

      {/* Financial KPIs */}
      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: '1.5rem' }}>
        <div className="stat-card success">
          <div className="stat-card-icon">📈</div>
          <div className="stat-value" style={{ fontSize: '1.5rem' }}>{formatMoney(summary.total_income)}</div>
          <div className="stat-label">إجمالي المقبوضات والمستخلصات المعتمدة</div>
        </div>

        <div className="stat-card danger">
          <div className="stat-card-icon">🧾</div>
          <div className="stat-value" style={{ fontSize: '1.5rem' }}>{formatMoney(summary.total_expenses)}</div>
          <div className="stat-label">إجمالي المصروفات المنفقة بالمشاريع</div>
        </div>

        <div className="stat-card card-kpi-contracts">
          <div className="stat-card-icon">💰</div>
          <div className="stat-value" style={{ fontSize: '1.5rem' }}>{formatMoney(summary.net_cash_flow)}</div>
          <div className="stat-label">صافي الفائض النقدي الحالي</div>
        </div>
      </div>

      {/* Page Header Actions */}
      <div className="page-header">
        <div className="page-header-left">
          <div className="page-title">💰 الإدارة المالية والمحاسبية للمشروعات</div>
        </div>
        <div className="page-header-actions">
          {activeTab === 'ipcs' && (
            <button onClick={() => setShowIpcModal(true)} className="btn btn-primary">
              + إصدار مستخلص مالك جديد (IPC)
            </button>
          )}
          {activeTab === 'expenses' && (
            <button onClick={() => setShowExpenseModal(true)} className="btn btn-primary">
              + تسجيل مصروف مالي
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button
          onClick={() => setActiveTab('ipcs')}
          className={`tab-btn ${activeTab === 'ipcs' ? 'active' : ''}`}
        >
          📄 مستخلصات العميل ({client_ipcs.length})
        </button>
        <button
          onClick={() => setActiveTab('expenses')}
          className={`tab-btn ${activeTab === 'expenses' ? 'active' : ''}`}
        >
          🧾 مصروفات المشاريع ({expenses.length})
        </button>
        <button
          onClick={() => setActiveTab('petty_cash')}
          className={`tab-btn ${activeTab === 'petty_cash' ? 'active' : ''}`}
        >
          💵 العهد النقدية ({petty_cash_funds.length})
        </button>
      </div>

      {/* Tab 1: Client IPCs */}
      {activeTab === 'ipcs' && (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>رقم المستخلص</th>
                <th>المشروع</th>
                <th>المبلغ المعتمد (الأساسي)</th>
                <th>ضريبة القيمة المضافة</th>
                <th>استقطاع حسن التنفيذ</th>
                <th>الصافي المستحق للصرف</th>
                <th>الحالة</th>
              </tr>
            </thead>
            <tbody>
              {client_ipcs.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '3rem' }}>
                    <div className="empty-state">
                      <div className="empty-state-icon">📄</div>
                      <div className="empty-state-title">لا توجد مستخلصات مالك مسجلة بعد</div>
                    </div>
                  </td>
                </tr>
              ) : (
                client_ipcs.map(ipc => (
                  <tr key={ipc.id}>
                    <td style={{ fontWeight: 700, color: 'var(--brand-primary-light)' }}>{ipc.ipc_number}</td>
                    <td style={{ fontWeight: 600 }}>{ipc.project?.name}</td>
                    <td>{formatMoney(ipc.approved_amount)}</td>
                    <td style={{ color: '#93c5fd' }}>+{formatMoney(ipc.vat_amount)}</td>
                    <td style={{ color: '#fca5a5' }}>-{formatMoney(ipc.retention_deduction)}</td>
                    <td style={{ fontWeight: 800, color: '#10b981', fontSize: '1rem' }}>
                      {formatMoney(ipc.net_approved_amount)}
                    </td>
                    <td>
                      <span className="badge badge-success">معتمد</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 2: Expenses */}
      {activeTab === 'expenses' && (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>بند المصروف</th>
                <th>المشروع</th>
                <th>التاريخ</th>
                <th>المبلغ</th>
                <th>طريقة الدفع / المستفيد</th>
                <th>مسجل القيد</th>
              </tr>
            </thead>
            <tbody>
              {expenses.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '3rem' }}>
                    <div className="empty-state">
                      <div className="empty-state-icon">🧾</div>
                      <div className="empty-state-title">لا توجد مصروفات مسجلة</div>
                    </div>
                  </td>
                </tr>
              ) : (
                expenses.map(exp => (
                  <tr key={exp.id}>
                    <td style={{ fontWeight: 700 }}>
                      <div>{exp.description}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{exp.expense_category}</div>
                    </td>
                    <td style={{ fontWeight: 600 }}>{exp.project?.name || 'مصروف عام'}</td>
                    <td>{exp.expense_date}</td>
                    <td style={{ fontWeight: 800, color: '#ef4444' }}>{formatMoney(exp.amount)}</td>
                    <td>{exp.paid_to || 'نقدي'}</td>
                    <td>{exp.recorder?.full_name || 'المحاسب'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 3: Petty Cash */}
      {activeTab === 'petty_cash' && (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>اسم العهدة</th>
                <th>أمين العهدة</th>
                <th>المشروع</th>
                <th>المبلغ المخصص</th>
                <th>الرصيد المتبقي الحالي</th>
                <th>الحالة</th>
              </tr>
            </thead>
            <tbody>
              {petty_cash_funds.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '3rem' }}>
                    <div className="empty-state">
                      <div className="empty-state-icon">💵</div>
                      <div className="empty-state-title">لا توجد عهد نقدية مسجلة</div>
                    </div>
                  </td>
                </tr>
              ) : (
                petty_cash_funds.map(fund => (
                  <tr key={fund.id}>
                    <td style={{ fontWeight: 700 }}>{fund.fund_name}</td>
                    <td>{fund.custodian?.full_name || 'مهندس الموقع'}</td>
                    <td>{fund.project?.name || 'عهدة عامة'}</td>
                    <td>{formatMoney(fund.total_allocated)}</td>
                    <td style={{ fontWeight: 800, color: '#10b981' }}>{formatMoney(fund.current_balance)}</td>
                    <td>
                      <span className="badge badge-success">نشطة</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* New Client IPC Modal */}
      {showIpcModal && (
        <div className="modal-overlay">
          <div className="modal modal-lg">
            <div className="modal-header">
              <div className="modal-title">📄 إصدار مستخلص مالك (Client IPC)</div>
              <button onClick={() => setShowIpcModal(false)} className="btn-icon btn-ghost">✕</button>
            </div>
            <form onSubmit={handleCreateIpc}>
              <div className="modal-body">
                <div className="form-grid form-grid-2">
                  <div className="form-group">
                    <label className="form-label required">المشروع</label>
                    <select
                      required
                      className="form-control"
                      value={ipcForm.data.project_id}
                      onChange={e => ipcForm.setData('project_id', e.target.value)}
                    >
                      <option value="">-- اختر المشروع --</option>
                      {projects.map(p => (
                        <option key={p.id} value={p.id}>{p.name} ({p.code})</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label required">رقم المستخلص</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      placeholder="مثال: IPC-01"
                      value={ipcForm.data.ipc_number}
                      onChange={e => ipcForm.setData('ipc_number', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label required">المبلغ المطلوب اعتماده (ج.م)</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      className="form-control"
                      placeholder="0.00"
                      value={ipcForm.data.requested_amount}
                      onChange={e => ipcForm.setData('requested_amount', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">المبلغ المعتمد فعلياً</label>
                    <input
                      type="number"
                      step="0.01"
                      className="form-control"
                      placeholder="اتركه فارغاً للتطابق مع المطلوب"
                      value={ipcForm.data.approved_amount}
                      onChange={e => ipcForm.setData('approved_amount', e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group" style={{ marginTop: '1rem' }}>
                  <label className="form-label">ملاحظات المستخلص</label>
                  <textarea
                    rows={2}
                    className="form-control"
                    placeholder="ملاحظات حول نسبة الإنجاز والاعتماد..."
                    value={ipcForm.data.notes}
                    onChange={e => ipcForm.setData('notes', e.target.value)}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setShowIpcModal(false)} className="btn btn-outline">إلغاء</button>
                <button type="submit" disabled={ipcForm.processing} className="btn btn-primary">
                  حفظ المستخلص واحتساب الضريبة والاستقطاع ←
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* New Expense Modal */}
      {showExpenseModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <div className="modal-title">🧾 تسجيل مصروف موقع / مشروع</div>
              <button onClick={() => setShowExpenseModal(false)} className="btn-icon btn-ghost">✕</button>
            </div>
            <form onSubmit={handleCreateExpense}>
              <div className="modal-body">
                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label required">المشروع</label>
                  <select
                    className="form-control"
                    value={expenseForm.data.project_id}
                    onChange={e => expenseForm.setData('project_id', e.target.value)}
                  >
                    <option value="">-- مصروف إداري عام --</option>
                    {projects.map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label required">وصف وبيان المصروف</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    placeholder="مثال: شراء محابس طوارئ لموقع التجمع"
                    value={expenseForm.data.description}
                    onChange={e => expenseForm.setData('description', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label required">المبلغ المنصرف (ج.م)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    className="form-control"
                    placeholder="0.00"
                    value={expenseForm.data.amount}
                    onChange={e => expenseForm.setData('amount', e.target.value)}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setShowExpenseModal(false)} className="btn btn-outline">إلغاء</button>
                <button type="submit" disabled={expenseForm.processing} className="btn btn-primary">
                  حفظ المصروف ←
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
