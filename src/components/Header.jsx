import { Menu, ChevronDown, Bell, Search } from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function Header({ projectName = 'The main Project' }) {
  return (
    <div style={{
      width: '100%', height: '52px',
      background: 'var(--color-bg-card)',
      borderBottom: '1px solid var(--color-border)',
      display: 'flex', alignItems: 'center',
      padding: '0 16px', gap: '10px',
      flexShrink: 0, zIndex: 10,
    }}>
      <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px', borderRadius: 'var(--radius-md)', display: 'flex', color: 'var(--color-text-secondary)', transition: 'background 0.15s' }}
        onMouseEnter={e => e.currentTarget.style.background = 'var(--color-bg-page)'}
        onMouseLeave={e => e.currentTarget.style.background = 'none'}>
        <Menu size={18} />
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
        <span style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-medium)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)', letterSpacing: '-0.01em' }}>
          {projectName}
        </span>
        <ChevronDown size={14} color="var(--color-text-secondary)" />
      </div>

      <div style={{ flex: 1 }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--color-bg-page)', borderRadius: 'var(--radius-lg)', padding: '6px 12px', cursor: 'pointer', border: '1px solid var(--color-border)', transition: 'border-color 0.15s' }}
        onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--color-accent)'}
        onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--color-border)'}>
        <Search size={13} color="var(--color-text-secondary)" />
        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', fontFamily: 'var(--font-ui)' }}>Search</span>
      </div>

      <div style={{ position: 'relative' }}>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px', borderRadius: 'var(--radius-md)', display: 'flex', color: 'var(--color-text-secondary)', transition: 'background 0.15s' }}
          onMouseEnter={e => e.currentTarget.style.background = 'var(--color-bg-page)'}
          onMouseLeave={e => e.currentTarget.style.background = 'none'}>
          <Bell size={18} />
        </button>
        <span style={{ position: 'absolute', top: '3px', right: '3px', background: 'var(--color-status-red)', color: '#fff', fontSize: '8px', fontWeight: 'var(--fw-semi)', width: '14px', height: '14px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-ui)' }}>8</span>
      </div>

      <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="User"
        style={{ width: 32, height: 32, borderRadius: '50%', border: '1.5px solid var(--color-border)', objectFit: 'cover', cursor: 'pointer', flexShrink: 0 }} />
    </div>
  );
}
