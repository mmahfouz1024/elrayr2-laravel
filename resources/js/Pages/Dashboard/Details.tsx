import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Components/AppLayout';

interface DetailsProps {
  type: string;
  title: string;
  items: any[];
}

export default function Details({ type, title, items }: DetailsProps) {
  return (
    <AppLayout title={title} subtitle="تفاصيل السجلات والبيانات الموسعة" icon="📊">
      <Head title={`${title} - الرايق ERP`} />

      <div className="page-header">
        <div className="page-header-left">
          <div className="page-title">{title}</div>
        </div>
        <div className="page-header-actions">
          <Link href="/dashboard" className="btn btn-outline">
            ← العودة للوحة التحكم
          </Link>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>البيان</th>
              <th>التفاصيل</th>
            </tr>
          </thead>
          <tbody>
            {items?.length === 0 ? (
              <tr>
                <td colSpan={3} style={{ textAlign: 'center', padding: '3rem' }}>لا توجد عناصر</td>
              </tr>
            ) : (
              items?.map((item: any, idx: number) => (
                <tr key={item.id || idx}>
                  <td style={{ fontWeight: 700 }}>{idx + 1}</td>
                  <td style={{ fontWeight: 700 }}>{item.name || item.worker_name || item.fault_description}</td>
                  <td>{item.client_name || item.craft || item.system_type || '-'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}
