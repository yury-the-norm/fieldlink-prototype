import { CheckSquare } from 'lucide-react';
import { MILESTONES } from '../data/mockData';

export function ScheduleHealth() { return null; }

const VAR = {
  late:    { color: 'var(--color-status-red)',    bg: 'var(--color-status-red-bg)'    },
  early:   { color: 'var(--color-status-green)',  bg: 'var(--color-status-green-bg)'  },
  pending: { color: 'var(--color-text-muted)',    bg: 'var(--color-bg-page)'          },
};

export function ScheduleMilestones() {
  return (
    <div style={{ background: 'var(--color-bg-card)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-card)', border: '1px solid var(--color-border)', display: 'flex', flexDirection: 'column', width: '100%', height: '100%', overflow: 'hidden' }}>
      <div style={{ height: 40, flexShrink: 0, display: 'flex', alignItems: 'center', padding: '0 14px', borderBottom: '1px solid var(--color-border-subtle)' }}>
        <CheckSquare size={13} color="var(--color-status-green)" />
        <span style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-medium)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)', marginLeft: 7 }}>Schedule Milestones</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 58px 58px 72px', padding: '5px 14px', borderBottom: '1px solid var(--color-border-subtle)', flexShrink: 0 }}>
        {['MILESTONE','GOAL','DONE','STATUS'].map((h, i) => (
          <span key={i} style={{ fontSize: 10, color: 'var(--color-text-muted)', fontFamily: 'var(--font-ui)', fontWeight: 'var(--fw-medium)', letterSpacing: '0.04em', textTransform: 'uppercase', textAlign: i > 0 ? 'center' : 'left' }}>{h}</span>
        ))}
      </div>
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {MILESTONES.map((m) => {
          const c = VAR[m.status];
          const badge = m.status === 'pending' ? 'TBD' : m.status === 'late' ? `+${m.variance}d late` : `-${Math.abs(m.variance)}d early`;
          return (
            <details key={m.id} style={{ borderBottom: '1px solid var(--color-border-subtle)' }}>
              <summary
                style={{ display: 'grid', gridTemplateColumns: '1fr 58px 58px 72px', padding: '9px 14px', cursor: 'pointer', alignItems: 'center', listStyle: 'none', transition: 'background 0.1s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--color-accent-light)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--fw-medium)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)' }}>{m.name}</span>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-ui)', textAlign: 'center' }}>{m.goalDate}</span>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-ui)', textAlign: 'center' }}>{m.doneDate || '—'}</span>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <span style={{ fontSize: 10, fontWeight: 'var(--fw-semi)', color: c.color, background: c.bg, padding: '2px 6px', borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font-ui)', whiteSpace: 'nowrap' }}>{badge}</span>
                </div>
              </summary>
              <div style={{ padding: '8px 14px 10px', background: 'var(--color-bg-page)', borderTop: '1px solid var(--color-border-subtle)' }}>
                <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-ui)' }}>
                  <strong style={{ color: 'var(--color-text-primary)' }}>{m.name}</strong>
                  <div style={{ marginTop: 3 }}>Goal: <strong>{m.goalDate}</strong>{m.doneDate && <> · Done: <strong>{m.doneDate}</strong></>}</div>
                  {m.variance !== null
                    ? <div style={{ color: c.color, fontWeight: 'var(--fw-medium)', marginTop: 2 }}>{m.variance > 0 ? `${m.variance} days late` : `${Math.abs(m.variance)} days ahead`}</div>
                    : <div style={{ color: 'var(--color-text-muted)', marginTop: 2 }}>Not yet completed</div>}
                </div>
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
