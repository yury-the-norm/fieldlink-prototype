import { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import DatabaseStatus from '../components/DatabaseStatus';
import TeamStatus from '../components/TeamStatus';
import { ScheduleMilestones } from '../components/SchedulePanels';
import DetailDrawer from '../components/DetailDrawer';
import PdfOverlay from '../components/PdfOverlay';
import AnnotationOverlay from '../components/AnnotationOverlay';
import { useAnnotation } from '../hooks/useAnnotation';
import { PROJECT_INFO, SCHEDULE_HEALTH } from '../data/mockData';
import { FileText, ExternalLink, Calendar, Building2, AlertTriangle, Clock } from 'lucide-react';

const G = 8;

// ── Shared Widget Header (40px, identical across all widgets) ─────
function WidgetHeader({ icon: Icon, iconColor, title, extra }) {
  return (
    <div style={{ height: 40, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 14px', borderBottom: '1px solid var(--color-border-subtle)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
        <Icon size={13} color={iconColor || 'var(--color-accent)'} />
        <span style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-medium)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)' }}>{title}</span>
      </div>
      {extra}
    </div>
  );
}

// ── Shared Card ───────────────────────────────────────────────────
function Card({ children, style = {} }) {
  return (
    <div style={{ background: 'var(--color-bg-card)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-card)', border: '1px solid var(--color-border)', display: 'flex', flexDirection: 'column', overflow: 'hidden', width: '100%', height: '100%', ...style }}>
      {children}
    </div>
  );
}

// ── Action Button ─────────────────────────────────────────────────
function ActionBtn({ icon: Icon, label, onClick, primary }) {
  return (
    <motion.button whileHover={{ opacity: 0.85 }} whileTap={{ scale: 0.97 }} onClick={onClick}
      style={{ flex: 1, padding: '6px 0', background: primary ? 'var(--color-primary)' : 'transparent', border: `1px solid ${primary ? 'var(--color-primary)' : 'var(--color-border)'}`, borderRadius: 'var(--radius-md)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
      <Icon size={11} color={primary ? '#fff' : 'var(--color-text-secondary)'} />
      <span style={{ fontSize: 'var(--text-sm)', color: primary ? '#fff' : 'var(--color-text-primary)', fontFamily: 'var(--font-ui)', fontWeight: 'var(--fw-medium)' }}>{label}</span>
    </motion.button>
  );
}

// ── InfoRow ───────────────────────────────────────────────────────
function InfoRow({ label, value, accent, last }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 0', borderBottom: last ? 'none' : '1px solid var(--color-border-subtle)' }}>
      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', fontFamily: 'var(--font-ui)', fontWeight: 'var(--fw-regular)' }}>{label}</span>
      <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--fw-medium)', color: accent || 'var(--color-text-primary)', fontFamily: 'var(--font-ui)' }}>{value}</span>
    </div>
  );
}

// ── Project Details (30%) ─────────────────────────────────────────
function ProjectInfoCard({ onPdfClick }) {
  const p = PROJECT_INFO;
  return (
    <Card>
      <WidgetHeader icon={Building2} title="Project Details" />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '4px 14px' }}>
        <InfoRow label="Units" value={p.units} />
        <InfoRow label="NRSF" value={`${p.nrsf} sqft`} />
        <InfoRow label="Type" value={p.type} accent="var(--color-accent)" last />
      </div>
      <div style={{ display: 'flex', gap: G, padding: `${G}px 14px`, flexShrink: 0 }}>
        <ActionBtn icon={FileText} label="Project PDF" onClick={onPdfClick} primary />
        <ActionBtn icon={ExternalLink} label="DX BIM" onClick={() => alert('External link')} />
      </div>
    </Card>
  );
}

// ── Schedule Health (30%) ─────────────────────────────────────────
function ScheduleHealthCard() {
  const s = SCHEDULE_HEALTH;
  const pct = Math.round(((s.contingencyStart - s.contingencyRemaining) / s.contingencyStart) * 100);
  return (
    <Card>
      <WidgetHeader icon={AlertTriangle} iconColor="var(--color-status-orange)" title="Schedule Health"
        extra={<span style={{ fontSize: 10, color: 'var(--color-text-muted)', fontFamily: 'var(--font-ui)', fontStyle: 'italic' }}>From PM's Schedule</span>} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: `${G}px 14px` }}>
        <div>
          <div style={{ fontSize: 10, color: 'var(--color-text-muted)', fontFamily: 'var(--font-ui)', marginBottom: 6 }}>Contingency Days</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, marginBottom: 8 }}>
            <div>
              <div style={{ fontSize: 22, fontWeight: 'var(--fw-regular)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)', lineHeight: 1 }}>{s.contingencyStart}</div>
              <div style={{ fontSize: 10, color: 'var(--color-text-muted)', fontFamily: 'var(--font-ui)' }}>Start</div>
            </div>
            <span style={{ color: 'var(--color-border)', fontSize: 13, paddingBottom: 12 }}>→</span>
            <div>
              <div style={{ fontSize: 22, fontWeight: 'var(--fw-regular)', color: 'var(--color-status-orange)', fontFamily: 'var(--font-ui)', lineHeight: 1 }}>{s.contingencyRemaining}</div>
              <div style={{ fontSize: 10, color: 'var(--color-text-muted)', fontFamily: 'var(--font-ui)' }}>Remaining</div>
            </div>
          </div>
          <div style={{ height: 4, background: 'var(--color-border)', borderRadius: 2, overflow: 'hidden', marginBottom: 3 }}>
            <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.7, ease: 'easeOut' }}
              style={{ height: '100%', borderRadius: 2, background: 'var(--color-status-orange)' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 10, color: 'var(--color-text-muted)', fontFamily: 'var(--font-ui)' }}>Used: {s.contingencyStart - s.contingencyRemaining}d</span>
            <span style={{ fontSize: 10, color: 'var(--color-text-muted)', fontFamily: 'var(--font-ui)' }}>Left: {s.contingencyRemaining}d</span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '7px 10px', background: 'var(--color-bg-page)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <Clock size={11} color="var(--color-status-green)" />
            <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-ui)' }}>Days to TCO</span>
          </div>
          <span style={{ fontSize: 22, fontWeight: 'var(--fw-regular)', color: 'var(--color-status-green)', fontFamily: 'var(--font-ui)' }}>{s.daysToTCO}</span>
        </div>
      </div>
    </Card>
  );
}

// ── Turn Dates (40%) ──────────────────────────────────────────────
function TurnDatesCard() {
  const p = PROJECT_INFO;
  return (
    <Card>
      <WidgetHeader icon={Calendar} title="Turn Dates" />
      <div style={{ flex: 1, overflowY: 'auto', padding: '4px 14px' }}>
        {p.segments.map((seg, i) => (
          <div key={seg.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: i < p.segments.length - 1 ? '1px solid var(--color-border-subtle)' : 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 20, height: 20, borderRadius: 'var(--radius-sm)', background: 'var(--color-accent-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontSize: 10, fontWeight: 'var(--fw-semi)', color: 'var(--color-accent)', fontFamily: 'var(--font-ui)' }}>{seg.id}</span>
              </div>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-ui)' }}>{seg.label}</span>
            </div>
            <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--fw-medium)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)' }}>{seg.date}</span>
          </div>
        ))}
      </div>
      <div style={{ padding: `4px 14px ${G}px`, flexShrink: 0 }}>
        <span style={{ fontSize: 10, color: 'var(--color-text-muted)', fontFamily: 'var(--font-ui)', fontStyle: 'italic' }}>↳ Input in project setup</span>
      </div>
    </Card>
  );
}

// ── Dashboard ─────────────────────────────────────────────────────
export default function DashboardScreen({ activeScreen, onNavigate }) {
  const [selectedRow, setSelectedRow] = useState(null);
  const [pdfOpen, setPdfOpen] = useState(false);
  const { isVisible: annotationsVisible } = useAnnotation();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
      style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <Header projectName="The main Project" />
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Sidebar activeScreen={activeScreen} onNavigate={onNavigate} />
        <div style={{
          flex: 1, background: 'var(--color-bg-page)',
          padding: G, display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gridTemplateRows: '60fr 40fr',
          gap: G, overflow: 'hidden',
        }}>
          {/* Col 1 span both rows */}
          <div style={{ gridColumn: '1', gridRow: '1 / 3', display: 'flex', flexDirection: 'column', gap: G, overflow: 'hidden', minHeight: 0 }}>
            <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 }} style={{ flex: '30 0 0', minHeight: 0 }}>
              <ProjectInfoCard onPdfClick={() => setPdfOpen(true)} />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.07 }} style={{ flex: '30 0 0', minHeight: 0 }}>
              <ScheduleHealthCard />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.10 }} style={{ flex: '40 0 0', minHeight: 0 }}>
              <TurnDatesCard />
            </motion.div>
          </div>
          {/* Col 2-3 row 1 */}
          <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.10 }}
            style={{ gridColumn: '2 / 4', gridRow: '1', minHeight: 0, display: 'flex' }}>
            <TeamStatus onRowClick={setSelectedRow} />
          </motion.div>
          {/* Col 2 row 2 */}
          <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.13 }}
            style={{ gridColumn: '2', gridRow: '2', minHeight: 0, display: 'flex' }}>
            <DatabaseStatus />
          </motion.div>
          {/* Col 3 row 2 */}
          <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}
            style={{ gridColumn: '3', gridRow: '2', minHeight: 0, display: 'flex' }}>
            <ScheduleMilestones />
          </motion.div>
        </div>
      </div>
      <DetailDrawer row={selectedRow} onClose={() => setSelectedRow(null)} />
      <PdfOverlay visible={pdfOpen} onClose={() => setPdfOpen(false)} />
      <AnnotationOverlay visible={annotationsVisible} />
    </motion.div>
  );
}
