import { motion } from 'framer-motion';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import { ClipboardList, BarChart2, Sparkles } from 'lucide-react';

function PlaceholderContent({ icon: Icon, title, subtitle, badge }) {
  return (
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-bg-page)' }}>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        style={{ background: 'var(--color-bg-card)', borderRadius: 'var(--radius-xl)', padding: '48px 52px', textAlign: 'center', boxShadow: 'var(--shadow-md)', border: '1px solid var(--color-border)', maxWidth: '420px' }}>
        <div style={{ width: 64, height: 64, borderRadius: 'var(--radius-xl)', background: 'var(--color-accent-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
          <Icon size={28} color="var(--color-accent)" />
        </div>
        <div style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--fw-semi)', color: 'var(--color-text-heading)', fontFamily: 'var(--font-display)', marginBottom: '10px' }}>{title}</div>
        <div style={{ fontSize: 'var(--text-base)', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-ui)', lineHeight: 1.6, marginBottom: '20px' }}>{subtitle}</div>
        {badge && (
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'var(--color-accent-light)', border: '1px solid var(--color-border)', borderRadius: '20px', padding: '5px 12px' }}>
            <Sparkles size={12} color="var(--color-accent)" />
            <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-accent)', fontWeight: 'var(--fw-medium)', fontFamily: 'var(--font-ui)' }}>{badge}</span>
          </div>
        )}
      </motion.div>
    </div>
  );
}

export function ChecklistsScreen({ activeScreen, onNavigate }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
      style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Header projectName="The main Project" />
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Sidebar activeScreen={activeScreen} onNavigate={onNavigate} />
        <PlaceholderContent icon={ClipboardList} title="Checklists" subtitle="Interactive checklist management is coming in Phase II. Assign tasks, track progress, and manage your team's workflow directly from the dashboard." badge="Coming in Phase II" />
      </div>
    </motion.div>
  );
}

export function ReportsScreen({ activeScreen, onNavigate }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
      style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Header projectName="The main Project" />
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Sidebar activeScreen={activeScreen} onNavigate={onNavigate} />
        <PlaceholderContent icon={BarChart2} title="Reporting" subtitle="Reporting module is being architected with AI capabilities in mind. Query your project data using natural language and get instant field reports." badge="Reporting module — AI-ready" />
      </div>
    </motion.div>
  );
}
