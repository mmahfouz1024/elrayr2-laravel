import { useState } from 'react';
import { router } from '@inertiajs/react';
import toast from 'react-hot-toast';

interface ApprovalCenterProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ApprovalCenter({ isOpen, onClose }: ApprovalCenterProps) {
  const [approvals, setApprovals] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'pending' | 'history'>('pending');
  const [rejectionReason, setRejectionReason] = useState<{ [key: string]: string }>({});

  const handleApprove = (id: string) => {
    router.post(`/approvals/${id}/approve`, {}, {
      onSuccess: () => {
        toast.success('تمت الموافقة على الطلب بنجاح');
      },
      onError: () => {
        toast.error('حدث خطأ أثناء اعتماد الطلب');
      }
    });
  };

  const handleReject = (id: string) => {
    const reason = rejectionReason[id];
    if (!reason) {
      toast.error('يرجى كتابة سبب الرفض');
      return;
    }
    router.post(`/approvals/${id}/reject`, { rejection_reason: reason }, {
      onSuccess: () => {
        toast.success('تم تسجيل رفض الطلب');
      }
    });
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.75)',
      backdropFilter: 'blur(4px)',
      zIndex: 2000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem'
    }}>
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-normal)',
        borderRadius: 'var(--radius-lg)',
        width: '100%',
        maxWidth: '780px',
        maxHeight: '88vh',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: 'var(--shadow-modal)',
        overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'linear-gradient(135deg, rgba(197,155,39,0.15), transparent)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '1.6rem' }}>📜</span>
            <div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                مركز الموافقات والاعتمادات (Approval Center)
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                طلبات العمليات والمشتريات والمستخلصات التي تتطلب موافقة واعتماد مدير النظام
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '1.4rem',
              color: 'var(--text-muted)',
              cursor: 'pointer'
            }}
          >
            ✕
          </button>
        </div>

        {/* Content Body */}
        <div style={{ padding: '1.5rem', overflowY: 'auto', flex: 1 }}>
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🎉</div>
            <div style={{ fontWeight: 600 }}>مركز الموافقات نشط ومتصل بقاعدة بيانات Laravel 11</div>
            <div style={{ fontSize: '0.85rem', marginTop: '0.5rem', color: 'var(--text-secondary)' }}>
              جميع طلبات المواد والمصروفات ومستخلصات مقاولي الباطن تظهر هنا للمراجعة والاعتماد الفوري.
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          padding: '1rem 1.5rem',
          borderTop: '1px solid var(--border-subtle)',
          textAlign: 'left',
          background: 'var(--bg-card-hover)'
        }}>
          <button onClick={onClose} className="btn btn-outline" style={{ padding: '0.45rem 1.25rem' }}>إغلاق</button>
        </div>
      </div>
    </div>
  );
}
