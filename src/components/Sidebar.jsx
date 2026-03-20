import { motion } from 'framer-motion';
import { LayoutDashboard, ClipboardList, BarChart2, Settings, LogOut } from 'lucide-react';

const NAV = [
  { id: 'dashboard',  label: 'Dashboard',  icon: LayoutDashboard },
  { id: 'checklists', label: 'Checklists', icon: ClipboardList },
  { id: 'reports',    label: 'Reports',    icon: BarChart2 },
];

export default function Sidebar({ activeScreen, onNavigate }) {
  return (
    <div style={{
      width: '180px', height: '100%',
      background: 'var(--color-bg-sidebar)',
      borderRight: '1px solid var(--color-border)',
      display: 'flex', flexDirection: 'column',
      padding: '12px 8px',
      flexShrink: 0,
    }}>
      {/* Logo area */}
      <div style={{ padding: '4px 8px 16px', borderBottom: '1px solid var(--color-border-subtle)', marginBottom: '8px' }}>
        <span style={{ fontSize: 'var(--text-base)', fontFamily: 'var(--font-display)', fontWeight: 400, color: 'var(--color-text-brand)', letterSpacing: '0.01em' }}>
          FieldLINK
        </span>
      </div>

      {NAV.map(item => {
        const Icon = item.icon;
        const active = activeScreen === item.id;
        return (
          <motion.button key={item.id} onClick={() => onNavigate(item.id)}
            whileTap={{ scale: 0.98 }}
            style={{
              width: '100%', padding: '8px 10px',
              background: active ? 'var(--color-accent-light)' : 'transparent',
              border: 'none', borderRadius: 'var(--radius-lg)',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '10px',
              marginBottom: '2px',
              transition: 'background 0.12s',
            }}
            onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'var(--color-bg-page)'; }}
            onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}
          >
            <Icon size={16} color={active ? 'var(--color-accent)' : 'var(--color-text-secondary)'} />
            <span style={{
              fontSize: 'var(--text-base)',
              fontFamily: 'var(--font-ui)',
              fontWeight: active ? 'var(--fw-medium)' : 'var(--fw-regular)',
              color: active ? 'var(--color-accent)' : 'var(--color-text-primary)',
            }}>{item.label}</span>
          </motion.button>
        );
      })}

      <div style={{ flex: 1 }} />

      <div style={{ borderTop: '1px solid var(--color-border-subtle)', paddingTop: '8px' }}>
        <button style={{ width: '100%', padding: '8px 10px', background: 'transparent', border: 'none', borderRadius: 'var(--radius-lg)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', transition: 'background 0.12s' }}
          onMouseEnter={e => e.currentTarget.style.background = 'var(--color-bg-page)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
          <Settings size={16} color="var(--color-text-secondary)" />
          <span style={{ fontSize: 'var(--text-base)', fontFamily: 'var(--font-ui)', color: 'var(--color-text-secondary)' }}>Settings</span>
        </button>
        <button style={{ width: '100%', padding: '8px 10px', background: 'transparent', border: 'none', borderRadius: 'var(--radius-lg)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', transition: 'background 0.12s' }}
          onMouseEnter={e => e.currentTarget.style.background = 'var(--color-bg-page)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
          <LogOut size={16} color="var(--color-text-secondary)" />
          <span style={{ fontSize: 'var(--text-base)', fontFamily: 'var(--font-ui)', color: 'var(--color-text-secondary)' }}>Sign Out</span>
        </button>
      </div>
    </div>
  );
}
