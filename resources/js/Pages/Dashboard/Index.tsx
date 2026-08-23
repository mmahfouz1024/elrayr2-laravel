import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Components/AppLayout';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface DashboardProps {
  kpis: {
    active_projects: number;
    total_portfolio_value: number;
    active_labors: number;
    emergency_tickets: number;
    total_income: number;
    total_expenses: number;
    net_cash_flow: number;
  };
  recent_projects: any[];
  pending_approvals: any[];
  recent_tickets: any[];
  charts: {
    cashflow: {
      labels: string[];
      income: number[];
      expenses: number[];
    };
  };
}

export default function Dashboard({ kpis, recent_projects, pending_approvals, recent_tickets, charts }: DashboardProps) {
  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('ar-EG', {
      style: 'currency',
      currency: 'EGP',
      maximumFractionDigits: 0
    }).format(amount || 0);
  };

  const chartData = {
    labels: charts?.cashflow?.labels || ['الشهر 1', 'الشهر 2', 'الشهر 3', 'الشهر 4', 'الشهر 5', 'الشهر 6'],
    datasets: [
      {
        label: 'الإيرادات والمستخلصات المحصلة (ج.م)',
        data: charts?.cashflow?.income || [0, 0, 0, 0, 0, 0],
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.15)',
        fill: true,
        tension: 0.35,
      },
      {
        label: 'المصروفات والتكاليف المنفقة (ج.م)',
        data: charts?.cashflow?.expenses || [0, 0, 0, 0, 0, 0],
        borderColor: '#ef4444',
        backgroundColor: 'rgba(239, 68, 68, 0.15)',
        fill: true,
        tension: 0.35,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: '#cbd5e1',
          font: { family: 'Cairo' },
        },
      },
    },
    scales: {
      x: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94a3b8', font: { family: 'Cairo' } },
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94a3b8', font: { family: 'Cairo' } },
      },
    },
  };

  return (
    <AppLayout title="لوحة التحكم الرئيسية" subtitle="نظرة عامة ومؤشرات أداء المشروعات والمالية" icon="📊">
      <Head title="لوحة التحكم - الرايق ERP" />

      {/* KPI Cards Grid */}
      <div className="stat-grid">
        {/* 1. Active Projects */}
        <div className="stat-card card-kpi-projects">
          <div className="stat-card-icon">🏗️</div>
          <div className="stat-value">{kpis?.active_projects || 0}</div>
          <div className="stat-label">المشاريع الفعالة الجارية</div>
          <Link href="/projects" className="stat-card-link">عرض قائمة المشاريع ←</Link>
        </div>

        {/* 2. Portfolio Value */}
        <div className="stat-card card-kpi-contracts">
          <div className="stat-card-icon">💼</div>
          <div className="stat-value" style={{ fontSize: '1.4rem' }}>{formatMoney(kpis?.total_portfolio_value || 0)}</div>
          <div className="stat-label">إجمالي قيمة التعاقدات</div>
          <Link href="/finance" className="stat-card-link">المستخلصات والمالية ←</Link>
        </div>

        {/* 3. Active Labor */}
        <div className="stat-card card-kpi-employees">
          <div className="stat-card-icon">👷</div>
          <div className="stat-value">{kpis?.active_labors || 0}</div>
          <div className="stat-label">إجمالي العمالة المسجلة</div>
          <Link href="/labor" className="stat-card-link">كشف حضور اليوم ←</Link>
        </div>

        {/* 4. Emergency Fault Tickets */}
        <div className="stat-card card-kpi-tickets">
          <div className="stat-card-icon">🚨</div>
          <div className="stat-value">{kpis?.emergency_tickets || 0}</div>
          <div className="stat-label">بلاغات الأعطال والطوارئ</div>
          <Link href="/maintenance" className="stat-card-link">جدول الصيانة والتذاكر ←</Link>
        </div>
      </div>

      {/* Financial & Charts Overview */}
      <div className="dashboard-grid-2-1" style={{ marginBottom: '1.5rem' }}>
        {/* Cashflow Chart */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">📈 التدفق النقدي والإنفاق (آخر 6 أشهر)</div>
              <div className="card-subtitle">مقارنة شهرية بين المستخلصات المحصلة والمصروفات المدفوعة</div>
            </div>
          </div>
          <div style={{ height: '300px' }}>
            <Line data={chartData} options={chartOptions} />
          </div>
        </div>

        {/* Financial Summary Card */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div className="card-header">
            <div className="card-title">💰 المؤشرات المالية الحالية</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1, justifyContent: 'center' }}>
            <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16,185,129,0.25)', borderRadius: '12px' }}>
              <div style={{ fontSize: '0.8rem', color: '#6ee7b7' }}>إجمالي الإيرادات المحصلة</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#10b981', marginTop: '0.25rem' }}>
                {formatMoney(kpis?.total_income || 0)}
              </div>
            </div>

            <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: '12px' }}>
              <div style={{ fontSize: '0.8rem', color: '#fca5a5' }}>إجمالي المصروفات المنفقة</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ef4444', marginTop: '0.25rem' }}>
                {formatMoney(kpis?.total_expenses || 0)}
              </div>
            </div>

            <div style={{ padding: '1rem', background: 'rgba(197, 155, 39, 0.1)', border: '1px solid rgba(197,155,39,0.35)', borderRadius: '12px' }}>
              <div style={{ fontSize: '0.8rem', color: '#e5b83b' }}>صافي السيولة النقدية</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#c59b27', marginTop: '0.25rem' }}>
                {formatMoney(kpis?.net_cash_flow || 0)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Projects Table & Pending Approvals */}
      <div className="dashboard-grid-1-1">
        {/* Recent Projects */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">🏢 أحدث المشاريع الجارية</div>
            <Link href="/projects" className="btn btn-outline btn-sm">كل المشاريع</Link>
          </div>

          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>كود المشروع</th>
                  <th>اسم المشروع</th>
                  <th>العميل</th>
                  <th>القيمة التعاقدية</th>
                  <th>الحالة</th>
                </tr>
              </thead>
              <tbody>
                {recent_projects?.length === 0 ? (
                  <tr>
                    <td colSpan={5} style={{ textAlign: 'center', padding: '2rem' }}>لا توجد مشاريع مضافة بعد</td>
                  </tr>
                ) : (
                  recent_projects.map(p => (
                    <tr key={p.id}>
                      <td style={{ fontWeight: 700, color: 'var(--brand-primary-light)' }}>{p.code}</td>
                      <td style={{ fontWeight: 600 }}>
                        <Link href={`/projects/${p.id}`} style={{ color: '#fff', textDecoration: 'none' }}>
                          {p.name}
                        </Link>
                      </td>
                      <td>{p.client_name}</td>
                      <td style={{ fontWeight: 700 }}>{formatMoney(p.contract_value)}</td>
                      <td>
                        <span className={`badge ${p.status === 'active' ? 'badge-success' : 'badge-warning'}`}>
                          {p.status === 'active' ? 'قيد التنفيذ' : p.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Emergency Tickets and Faults */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">🚨 بلاغات الطوارئ الحديثة</div>
            <Link href="/maintenance" className="btn btn-outline btn-sm">لوحة الصيانة</Link>
          </div>

          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>المشروع / الموقع</th>
                  <th>وصف العطل</th>
                  <th>الأولوية</th>
                  <th>الحالة</th>
                </tr>
              </thead>
              <tbody>
                {recent_tickets?.length === 0 ? (
                  <tr>
                    <td colSpan={4} style={{ textAlign: 'center', padding: '2rem' }}>لا توجد بلاغات طوارئ مفتوحة</td>
                  </tr>
                ) : (
                  recent_tickets.map(t => (
                    <tr key={t.id}>
                      <td style={{ fontWeight: 600 }}>{t.project?.name || t.location || 'موقع خارجي'}</td>
                      <td>{t.fault_description}</td>
                      <td>
                        <span className={`badge ${t.priority === 'emergency' ? 'badge-danger' : 'badge-warning'}`}>
                          {t.priority === 'emergency' ? 'طوارئ عاجلة' : t.priority}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${t.status === 'open' ? 'badge-danger' : 'badge-success'}`}>
                          {t.status === 'open' ? 'مفتوح' : 'تم الحل'}
                        </span>
                      </td>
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
