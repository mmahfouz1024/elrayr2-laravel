import { useState, useEffect } from 'react';
import { Link, usePage, router } from '@inertiajs/react';

interface SubItem {
  href: string;
  label: string;
  icon: string;
}

interface NavItem {
  href: string;
  label: string;
  icon: string;
  module: string;
  adminOnly?: boolean;
  subItems?: SubItem[];
}

interface NavSection {
  section: string;
  items: NavItem[];
}

const navItems: NavSection[] = [
  {
    section: 'الرئيسية',
    items: [
      { href: '/dashboard', label: 'لوحة التحكم', icon: '📊', module: 'dashboard' },
    ],
  },
  {
    section: 'إدارة الأعمال والمشاريع',
    items: [
      {
        href: '/projects',
        label: 'المشاريع والتثمين',
        icon: '🏗️',
        module: 'projects',
        subItems: [
          { href: '/projects', label: 'قائمة المشاريع الفعالة', icon: '📊' },
          { href: '/estimation', label: 'الهندسة والتقدير والتثمين', icon: '📐' },
        ],
      },
      {
        href: '/procurement',
        label: 'المشتريات والمخازن',
        icon: '📦',
        module: 'procurement',
        subItems: [
          { href: '/procurement', label: 'طلبات وتوريد المواد', icon: '📝' },
          { href: '/procurement', label: 'اعتمادات المواد (Submittals)', icon: '📋' },
          { href: '/procurement', label: 'إدارة المستودعات والمخازن', icon: '🏢' },
        ],
      },
    ],
  },
  {
    section: 'العمليات والمالية',
    items: [
      {
        href: '/finance',
        label: 'المالية والمستخلصات',
        icon: '💰',
        module: 'finance',
        subItems: [
          { href: '/finance', label: 'مستخلصات العميل', icon: '📄' },
          { href: '/finance', label: 'مصروفات وتكاليف المشاريع', icon: '🧾' },
          { href: '/finance', label: 'التدفق النقدي والربحية', icon: '📈' },
        ],
      },
      {
        href: '/subcontractors',
        label: 'مقاولو الباطن',
        icon: '🤝',
        module: 'subcontractors',
        subItems: [
          { href: '/subcontractors', label: 'قائمة المقاولين', icon: '🏢' },
          { href: '/subcontractors', label: 'مستخلصات مقاولي الباطن', icon: '📄' },
        ],
      },
      { href: '/labor', label: 'العمالة اليومية', icon: '👷', module: 'labor' },
      {
        href: '/hr',
        label: 'الموارد البشرية والرواتب',
        icon: '👨‍💼',
        module: 'hr',
      },
      {
        href: '/maintenance',
        label: 'الصيانة والتشغيل',
        icon: '🔧',
        module: 'maintenance',
      },
    ],
  },
  {
    section: 'الإدارة',
    items: [
      { href: '/settings', label: 'الإعدادات والصلاحيات', icon: '⚙️', module: 'settings' },
    ],
  },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { url, props } = usePage<any>();
  const user = props.auth?.user;
  const role = user?.role || 'admin';
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({
    '/projects': true,
    '/procurement': true,
    '/finance': true,
    '/subcontractors': true,
  });

  const toggleMenu = (href: string) => {
    setOpenMenus(prev => ({ ...prev, [href]: !prev[href] }));
  };

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      {/* Logo */}
      <div className="sidebar-logo" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', width: '80%' }}>
          <img src="/logo.jpg" alt="Alrayq Logo" style={{ width: '100%', maxHeight: '42px', objectFit: 'contain', borderRadius: '4px' }} />
        </div>
        {onClose && (
          <button 
            className="sidebar-close-btn" 
            onClick={onClose} 
            style={{ 
              display: 'none', 
              background: 'none', 
              border: 'none', 
              color: 'var(--text-primary)', 
              fontSize: '1.25rem', 
              cursor: 'pointer' 
            }}
          >
            ✕
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {navItems.map((section) => (
          <div key={section.section}>
            <div className="sidebar-section-title">{section.section}</div>
            {section.items.map((item) => {
              const hasSub = item.subItems && item.subItems.length > 0;
              const isMenuOpen = !!openMenus[item.href];
              const isMainActive = url === item.href || (url.startsWith(item.href) && item.href !== '/');

              return (
                <div key={item.href} style={{ marginBottom: '0.25rem' }}>
                  <div
                    className={`nav-item ${isMainActive ? 'active' : ''}`}
                    onClick={() => {
                      if (hasSub) {
                        toggleMenu(item.href);
                      } else {
                        router.visit(item.href);
                      }
                    }}
                    style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span className="nav-icon">{item.icon}</span>
                      <span>{item.label}</span>
                    </div>
                    {hasSub && (
                      <span style={{ 
                        fontSize: '0.65rem', 
                        transition: 'transform 0.25s ease', 
                        transform: isMenuOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        opacity: 0.5,
                        color: '#93c5fd'
                      }}>
                        ▼
                      </span>
                    )}
                  </div>

                  {hasSub && isMenuOpen && (
                    <div className="nav-sub-menu">
                      {item.subItems?.map((sub, idx) => {
                        const isSubActive = url === sub.href;
                        return (
                          <Link
                            key={idx}
                            href={sub.href}
                            onClick={() => {
                              if (onClose) onClose();
                            }}
                            className={`nav-sub-item ${isSubActive ? 'active' : ''}`}
                          >
                            <span style={{ fontSize: '0.85rem' }}>{sub.icon}</span>
                            <span>{sub.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <div style={{
          padding: '0.75rem 1rem',
          background: 'linear-gradient(135deg, rgba(197,155,39,0.15), rgba(161,126,27,0.08))',
          borderRadius: '10px',
          border: '1px solid rgba(197,155,39,0.3)',
          boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
        }}>
          <div style={{ 
            fontSize: '0.65rem', 
            color: 'rgba(245,158,11,0.85)', 
            marginBottom: '0.3rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem'
          }}>
            <span style={{ 
              display: 'inline-block', 
              width: '6px', 
              height: '6px', 
              borderRadius: '50%', 
              background: '#34d399',
              boxShadow: '0 0 6px #34d399',
            }} />
            {role === 'admin' ? 'مدير النظام (كامل الصلاحيات)' : 'مستخدم (صلاحيات مخصصة)'}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.85)', fontWeight: 700 }}>
            🏗️ شركة الرايق للمقاولات
          </div>
        </div>
      </div>
    </aside>
  );
}
