import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, MoreVertical, ChevronRight } from 'lucide-react';
import { TEAM_STATUS } from '../data/mockData';

const COLS = '2fr 1.8fr 72px 40px 44px 44px 56px 18px';

const STATUS = {
  green:  { color: 'var(--color-status-green)',  bg: 'var(--color-status-green-bg)',  label: 'Active' },
  orange: { color: 'var(--color-status-orange)', bg: 'var(--color-status-orange-bg)', label: 'Slow'   },
  red:    { color: 'var(--color-status-red)',    bg: 'var(--color-status-red-bg)',    label: 'Idle'   },
};

function Avatar({ person }) {
  const [err, setErr] = useState(false);
  if (person.photo && !err) return <img src={person.photo} alt={person.name} onError={() => setErr(true)} style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover', flexShrink: 0, border: '1.5px solid var(--color-border)' }} />;
  return <div style={{ width: 28, height: 28, borderRadius: '50%', background: person.color || 'var(--color-accent)', color: '#fff', fontSize: 10, fontWeight: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-ui)', flexShrink: 0 }}>{person.initials}</div>;
}

export default function TeamStatus({ onRowClick }) {
  const rows = [...TEAM_STATUS].sort((a, b) => (a.pct >= 100 ? 1 : 0) - (b.pct >= 100 ? 1 : 0));
  return (
    <div style={{ background: 'var(--color-bg-card)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-card)', border: '1px solid var(--color-border)', display: 'flex', flexDirection: 'column', width: '100%', height: '100%', overflow: 'hidden' }}>
      {/* Header 40px */}
      <div style={{ height: 40, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 14px', borderBottom: '1px solid var(--color-border-subtle)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <Users size={13} color="var(--color-accent)" />
          <span style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-medium)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)' }}>Project Team</span>
          <div style={{ background: 'var(--color-accent-light)', borderRadius: 20, padding: '2px 8px' }}>
            <span style={{ fontSize: 11, color: 'var(--color-accent)', fontFamily: 'var(--font-ui)', fontWeight: 'var(--fw-medium)' }}>Last Week ▾</span>
          </div>
        </div>
        <MoreVertical size={14} color="var(--color-text-muted)" style={{ cursor: 'pointer' }} />
      </div>
      {/* Col headers */}
      <div style={{ display: 'grid', gridTemplateColumns: COLS, padding: '5px 14px', borderBottom: '1px solid var(--color-border-subtle)', flexShrink: 0 }}>
        {[{t:'CHECKLIST',a:'left'},{t:'ASSIGNEE',a:'left'},{t:'STATUS',a:'center'},{t:'7D',a:'center'},{t:'30D',a:'center'},{t:'DONE',a:'center'},{t:'%',a:'right'},{t:'',a:'center'}]
          .map((h, i) => (
            <span key={i} style={{ fontSize: 10, color: 'var(--color-text-muted)', fontFamily: 'var(--font-ui)', fontWeight: 'var(--fw-medium)', letterSpacing: '0.04em', textTransform: 'uppercase', textAlign: h.a, paddingRight: i === 6 ? 6 : 0 }}>{h.t}</span>
          ))}
      </div>
      {/* Rows */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {rows.map((row, idx) => {
          const s = STATUS[row.status] || STATUS.green;
          return (
            <motion.div key={row.id}
              initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.025 }}
              onClick={() => onRowClick?.(row)}
              whileHover={{ background: 'var(--color-accent-light)' }}
              style={{ display: 'grid', gridTemplateColumns: COLS, padding: '8px 14px', cursor: 'pointer', borderBottom: '1px solid var(--color-border-subtle)', alignItems: 'center', transition: 'background 0.1s', opacity: row.pct >= 100 ? 0.5 : 1 }}
            >
              <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--fw-medium)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', paddingRight: 8 }}>{row.checklist}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0, paddingRight: 8 }}>
                <Avatar person={row.assignee} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--fw-medium)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.assignee.name}</div>
                  <div style={{ fontSize: 10, color: 'var(--color-text-muted)', fontFamily: 'var(--font-ui)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.checklist}</div>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 3, background: s.bg, borderRadius: 20, padding: '2px 7px' }}>
                  <div style={{ width: 5, height: 5, borderRadius: '50%', background: s.color, flexShrink: 0 }} />
                  <span style={{ fontSize: 10, color: s.color, fontFamily: 'var(--font-ui)', fontWeight: 'var(--fw-medium)' }}>{s.label}</span>
                </div>
              </div>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)', textAlign: 'center' }}>{row.count7d}</span>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)', textAlign: 'center' }}>{row.count30d}</span>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)', textAlign: 'center' }}>{row.done}</span>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', paddingRight: 4 }}>
                <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--fw-medium)', color: row.pct > 60 ? 'var(--color-accent)' : 'var(--color-text-primary)', fontFamily: 'var(--font-ui)' }}>{row.pct}%</span>
                <div style={{ width: 36, height: 2, background: 'var(--color-border)', borderRadius: 1, marginTop: 2 }}>
                  <div style={{ height: '100%', borderRadius: 1, width: `${row.pct}%`, background: row.pct >= 100 ? 'var(--color-status-green)' : 'var(--color-accent)' }} />
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center' }}><ChevronRight size={12} color="var(--color-text-muted)" /></div>
            </motion.div>
          );
        })}
      </div>
      {/* Footer */}
      <div style={{ height: 36, borderTop: '1px solid var(--color-border-subtle)', display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 'var(--text-sm)', fontWeight: 'var(--fw-medium)', color: 'var(--color-accent)', fontFamily: 'var(--font-ui)', display: 'flex', alignItems: 'center', gap: 3 }}>
          View All <ChevronRight size={12} />
        </button>
      </div>
    </div>
  );
}
