import { useState } from 'react';
import { usePage, router, Link } from '@inertiajs/react';
import ApprovalCenter from './ApprovalCenter';

interface HeaderProps {
  title: string;
  subtitle?: string;
  icon?: string;
  onMenuToggle?: () => void;
}

const roleLabels: Record<string, string> = {
  admin: 'مدير النظام (كامل الصلاحيات)',
  manager: 'مدير عام الشركة',
  engineer: 'مهندس موقع/مشروع',
  supervisor: 'مشرف مواقع ميداني',
  store_keeper: 'أمين مخزن الموقع',
  hr: 'مسؤول الموارد البشرية',
  accountant: 'محاسب مالي'
};

export default function Header({ title, subtitle, icon, onMenuToggle }: HeaderProps) {
  const { props } = usePage<any>();
  const user = props.auth?.user;
  const counts = props.counts || {};
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [showApprovalCenter, setShowApprovalCenter] = useState(false);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const getInitials = (name?: string) => {
    if (!name) return 'م.ر';
    return name.split(' ').map(n => n[0]).join('.').substring(0, 5);
  };

  const notifications = [
    { id: 1, text: 'تنبيه: اقترب موعد انتهاء إقامة بعض العمالة خلال 10 أيام', type: 'warning' },
    { id: 2, text: 'طلب اعتماد مشتريات معلقة لمشروع شبكات الحريق', type: 'info' },
    { id: 3, text: 'بلاغ عطل طارئ مسجل في النظام', type: 'danger' }
  ];

  return (
    <header className="header" style={{ position: 'fixed', zIndex: 900 }}>
      <div className="header-title">
        {onMenuToggle && (
          <button 
            className="menu-toggle-btn header-icon-btn" 
            onClick={onMenuToggle}
            style={{ 
              display: 'none', 
              marginLeft: '0.75rem',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'none',
              border: 'none',
              color: 'var(--text-primary)',
              cursor: 'pointer'
            }}
            title="القائمة الجانبية"
          >
            <span style={{ fontSize: '1.25rem' }}>☰</span>
          </button>
        )}
        {icon && (
          typeof icon === 'string' && (icon.endsWith('.jpg') || icon.endsWith('.png') || icon.startsWith('/')) ? (
            <img src={icon} alt="Logo Icon" style={{ width: '28px', height: '28px', objectFit: 'contain', borderRadius: '4px', marginLeft: '0.5rem' }} />
          ) : (
            <span style={{ fontSize: '1.25rem', marginLeft: '0.5rem' }}>{icon}</span>
          )
        )}

        <div>
          <div>{title}</div>
          {subtitle && (
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 400 }} className="header-subtitle-mobile-hide">
              {subtitle}
            </div>
          )}
        </div>
      </div>

      <div className="header-actions">
        {/* Active User Role Badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
          padding: '0.25rem 0.6rem',
          background: user?.role === 'admin' ? 'rgba(197,155,39,0.15)' : 'rgba(59,130,246,0.15)',
          border: `1px solid ${user?.role === 'admin' ? 'rgba(197,155,39,0.4)' : 'rgba(59,130,246,0.3)'}`,
          borderRadius: 'var(--radius-full)',
          fontSize: '0.75rem',
          fontWeight: 600,
          color: user?.role === 'admin' ? '#e5b83b' : '#3b82f6'
        }}>
          <span>{user?.role === 'admin' ? '👑 ' + (user?.full_name || 'مدير النظام') : '👤 ' + (roleLabels[user?.role] || user?.full_name || 'موظف')}</span>
        </div>

        {/* Approval Center Button */}
        <button
          className="btn btn-outline btn-sm"
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            borderColor: (counts.pending_approvals || 0) > 0 ? 'rgba(234,179,8,0.6)' : 'var(--border-normal)',
            color: (counts.pending_approvals || 0) > 0 ? '#eab308' : 'var(--text-primary)',
            background: (counts.pending_approvals || 0) > 0 ? 'rgba(234,179,8,0.1)' : 'transparent',
            padding: '0.35rem 0.75rem',
            fontWeight: 600
          }}
          title="مركز الموافقات المعلقة"
          onClick={() => setShowApprovalCenter(true)}
        >
          <span>📜 مركز الموافقات</span>
          {(counts.pending_approvals || 0) > 0 && (
            <span style={{
              background: '#ef4444',
              color: '#fff',
              fontSize: '0.7rem',
              fontWeight: 700,
              borderRadius: '50%',
              width: '18px',
              height: '18px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {counts.pending_approvals}
            </span>
          )}
        </button>

        {/* Theme Toggle Button */}
        <button 
          className="header-icon-btn" 
          title={theme === 'dark' ? 'تفعيل الوضع المضيء' : 'تفعيل الوضع المظلم'} 
          onClick={toggleTheme}
          style={{ transition: 'transform 0.3s ease' }}
        >
          <span style={{ fontSize: '1.1rem' }}>{theme === 'dark' ? '☀️' : '🌙'}</span>
        </button>

        {/* Notifications Button */}
        <div style={{ position: 'relative' }}>
          <button 
            className="header-icon-btn" 
            title="الإشعارات" 
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowUserMenu(false);
            }}
          >
            <span style={{ fontSize: '1.1rem' }}>🔔</span>
            <span className="notification-badge">3</span>
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div style={{
              position: 'absolute',
              top: '46px',
              left: '0',
              width: '320px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-normal)',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-dropdown)',
              padding: '0.75rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
              zIndex: 1000
            }}>
              <div style={{
                fontSize: '0.85rem',
                fontWeight: 700,
                color: 'var(--text-primary)',
                borderBottom: '1px solid var(--border-subtle)',
                paddingBottom: '0.5rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span>🔔 التنبيهات الحية</span>
                <span className="badge badge-primary">3 تنبيهات</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.25rem' }}>
                {notifications.map(n => (
                  <div key={n.id} style={{
                    fontSize: '0.75rem',
                    padding: '0.5rem 0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    background: n.type === 'danger' ? 'rgba(239, 68, 68, 0.08)' : n.type === 'warning' ? 'rgba(245, 158, 11, 0.08)' : 'rgba(59, 130, 246, 0.08)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-secondary)',
                    lineHeight: '1.4'
                  }}>
                    {n.text}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Button */}
        <div style={{ position: 'relative' }}>
          <div 
            className="header-user" 
            onClick={() => {
              setShowUserMenu(!showUserMenu);
              setShowNotifications(false);
            }}
          >
            <div className="user-avatar">{getInitials(user?.full_name)}</div>
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)' }} className="header-username-mobile-hide">
              {user?.full_name || 'المستخدم'}
            </div>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>▾</span>
          </div>

          {/* User Menu Dropdown */}
          {showUserMenu && (
            <div style={{
              position: 'absolute',
              top: '46px',
              left: '0',
              width: '240px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-normal)',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-dropdown)',
              padding: '0.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.25rem',
              zIndex: 1000
            }}>
              <div style={{
                padding: '0.5rem',
                borderBottom: '1px solid var(--border-subtle)',
                fontSize: '0.75rem',
                color: 'var(--text-muted)'
              }}>
                الحساب: <strong>{user?.email || 'admin@alrayeq.com'}</strong>
              </div>

              <Link 
                href="/settings" 
                className="btn btn-ghost btn-sm" 
                style={{ justifyContent: 'flex-start', padding: '0.4rem 0.5rem', fontSize: '0.8rem', textDecoration: 'none' }}
                onClick={() => setShowUserMenu(false)}
              >
                ⚙️ إعدادات النظام
              </Link>
              
              <button 
                className="btn btn-ghost btn-sm text-danger" 
                style={{ justifyContent: 'flex-start', padding: '0.4rem 0.5rem', fontSize: '0.8rem' }}
                onClick={() => {
                  setShowUserMenu(false);
                  router.post('/logout');
                }}
              >
                🚪 تسجيل الخروج
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Approval Center Modal */}
      <ApprovalCenter
        isOpen={showApprovalCenter}
        onClose={() => setShowApprovalCenter(false)}
      />
    </header>
  );
}
