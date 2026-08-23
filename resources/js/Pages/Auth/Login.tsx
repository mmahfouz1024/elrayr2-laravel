import { useState, FormEvent } from 'react';
import { useForm, Head } from '@inertiajs/react';

export default function Login() {
  const { data, setData, post, processing, errors } = useForm({
    email: 'admin@alrayeq.com',
    password: 'password123',
    remember: true,
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    post('/login');
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(ellipse at center, #101420 0%, #06070a 100%)',
      padding: '1.5rem',
      fontFamily: 'Cairo, sans-serif'
    }}>
      <Head title="تسجيل الدخول - نظام الرايق للمقاولات" />
      
      <div style={{
        width: '100%',
        maxWidth: '440px',
        background: 'rgba(15, 17, 24, 0.85)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(197, 155, 39, 0.3)',
        borderRadius: '24px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.8), 0 0 30px rgba(197, 155, 39, 0.1)',
        padding: '2.5rem 2rem',
        textAlign: 'right',
        color: '#f8fafc',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '-40px',
          right: '-40px',
          width: '120px',
          height: '120px',
          background: 'radial-gradient(circle, rgba(197,155,39,0.2) 0%, transparent 70%)',
          borderRadius: '50%'
        }} />

        {/* Logo and Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <img 
            src="/logo.jpg" 
            alt="الرايق للمقاولات" 
            style={{ maxHeight: '60px', objectFit: 'contain', margin: '0 auto 1rem', borderRadius: '8px' }} 
          />
          <h1 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#f8fafc', marginBottom: '0.25rem' }}>
            نظام إدارة المشروعات والمقاولات (ERP)
          </h1>
          <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
            تسجيل الدخول إلى بيئة العمل الموحدة
          </p>
        </div>

        {errors.email && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.15)',
            border: '1px solid rgba(239, 68, 68, 0.4)',
            color: '#fca5a5',
            padding: '0.75rem',
            borderRadius: '8px',
            fontSize: '0.85rem',
            marginBottom: '1.25rem'
          }}>
            {errors.email}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="form-group">
            <label className="form-label" style={{ color: '#e2e8f0', fontSize: '0.85rem' }}>
              البريد الإلكتروني
            </label>
            <input
              type="email"
              required
              className="form-control"
              value={data.email}
              onChange={e => setData('email', e.target.value)}
              placeholder="name@alrayeq.com"
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '10px',
                padding: '0.75rem 1rem',
                color: '#fff'
              }}
            />
          </div>

          <div className="form-group">
            <label className="form-label" style={{ color: '#e2e8f0', fontSize: '0.85rem' }}>
              كلمة المرور
            </label>
            <input
              type="password"
              required
              className="form-control"
              value={data.password}
              onChange={e => setData('password', e.target.value)}
              placeholder="••••••••"
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '10px',
                padding: '0.75rem 1rem',
                color: '#fff'
              }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: '#94a3b8' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={data.remember}
                onChange={e => setData('remember', e.target.checked)}
              />
              <span>تذكر تسجيل الدخول</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={processing}
            style={{
              background: 'linear-gradient(135deg, #c59b27 0%, #a17e1b 100%)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '12px',
              padding: '0.85rem',
              fontSize: '1rem',
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(197, 155, 39, 0.4)',
              transition: 'transform 0.2s, box-shadow 0.2s',
              marginTop: '0.5rem'
            }}
          >
            {processing ? 'جاري التحقق...' : 'دخول النظام ←'}
          </button>
        </form>

        <div style={{
          marginTop: '1.75rem',
          paddingTop: '1rem',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          textAlign: 'center',
          fontSize: '0.75rem',
          color: '#64748b'
        }}>
          الرايق للمقاولات الكهروميكانيكية • بيئة Laravel 11 و PHP 8.3
        </div>
      </div>
    </div>
  );
}
