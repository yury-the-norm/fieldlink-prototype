import { motion, AnimatePresence } from 'framer-motion';
import { X, MoreVertical, CheckSquare } from 'lucide-react';
import { CHECKLIST_DETAIL } from '../data/mockData';

function Avatar({ photo, name, size = 40 }) {
  return <img src={photo} alt={name} style={{ width: size, height: size, borderRadius: '50%', objectFit: 'cover', border: '1.5px solid var(--color-border)', flexShrink: 0 }} onError={e => e.target.style.display='none'} />;
}

function ProgressRing({ value, size = 64 }) {
  const r = (size - 8) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)', flexShrink: 0 }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--color-border)" strokeWidth={5} />
      <motion.circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--color-accent)" strokeWidth={5}
        strokeDasharray={circ} initial={{ strokeDashoffset: circ }} animate={{ strokeDashoffset: offset }}
        transition={{ duration: 0.8, ease: 'easeOut' }} strokeLinecap="round" />
    </svg>
  );
}

const STATUS_COLOR = { green: 'var(--color-status-green)', orange: 'var(--color-status-orange)', red: 'var(--color-status-red)' };
const STATUS_LABEL = { green: 'Active', orange: 'Slow', red: 'Idle' };

export default function DetailDrawer({ row, onClose }) {
  const detail = row ? (CHECKLIST_DETAIL[row.id] || {
    name: row.checklist, assignee: row.assignee.name, photo: row.assignee.photo,
    progress: row.pct, total: row.total, done: row.done,
    nextMilestone: 'TBD', milestoneVariance: null,
    recentActivity: [
      { date: 'Last 7 days',  count: row.count7d,  note: 'Tasks checked' },
      { date: 'Last 30 days', count: row.count30d, note: 'Tasks checked' },
    ],
    segments: [],
  }) : null;

  return (
    <AnimatePresence>
      {row && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}
            style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.2)', zIndex: 40 }} />
          <motion.div
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 36 }}
            style={{ position: 'absolute', top: 0, right: 0, width: '340px', height: '100%', background: 'var(--color-bg-card)', borderLeft: '1px solid var(--color-border)', zIndex: 50, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
          >
            {/* Header */}
            <div style={{ height: 52, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', borderBottom: '1px solid var(--color-border-subtle)', flexShrink: 0 }}>
              <span style={{ fontSize: 'var(--text-md)', fontWeight: 'var(--fw-semi)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)' }}>{detail.name}</span>
              <div style={{ display: 'flex', gap: 4 }}>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 6, borderRadius: 'var(--radius-md)', color: 'var(--color-text-muted)' }}><MoreVertical size={16} /></button>
                <motion.button whileHover={{ background: 'var(--color-bg-page)' }} whileTap={{ scale: 0.92 }} onClick={onClose}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 6, borderRadius: 'var(--radius-md)', display: 'flex', color: 'var(--color-text-muted)', transition: 'background 0.12s' }}>
                  <X size={16} />
                </motion.button>
              </div>
            </div>

            {/* Assignee row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderBottom: '1px solid var(--color-border-subtle)' }}>
              <Avatar photo={detail.photo} name={detail.assignee} />
              <div>
                <div style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-medium)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)' }}>{detail.assignee}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 2 }}>
                  <div style={{ width: 7, height: 7, borderRadius: '50%', background: STATUS_COLOR[row.status] }} />
                  <span style={{ fontSize: 'var(--text-sm)', color: STATUS_COLOR[row.status], fontFamily: 'var(--font-ui)', fontWeight: 'var(--fw-medium)' }}>{STATUS_LABEL[row.status]}</span>
                  <span style={{ fontSize: 11, color: 'var(--color-text-muted)', fontFamily: 'var(--font-ui)' }}>· {row.lastUpdate}</span>
                </div>
              </div>
              <div style={{ flex: 1 }} />
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 10, color: 'var(--color-text-muted)', fontFamily: 'var(--font-ui)' }}>Next Milestone</div>
                <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--fw-medium)', color: 'var(--color-accent)', fontFamily: 'var(--font-ui)' }}>{detail.nextMilestone}</div>
              </div>
            </div>

            {/* Progress + stats */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '14px 16px', borderBottom: '1px solid var(--color-border-subtle)' }}>
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <ProgressRing value={detail.progress} />
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: 13, fontWeight: 'var(--fw-semi)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)' }}>{detail.progress}%</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 16 }}>
                {[{ l:'Total',l2: detail.total, c:'var(--color-text-primary)'},{ l:'Done', l2:detail.done, c:'var(--color-accent)'},{ l:'7 days', l2:row.count7d, c:'var(--color-status-green)'},{ l:'30 days', l2:row.count30d, c:'var(--color-status-orange)'}]
                  .map(s => (
                    <div key={s.l} style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 18, fontWeight: 'var(--fw-semi)', color: s.c, fontFamily: 'var(--font-ui)', lineHeight: 1 }}>{s.l2}</div>
                      <div style={{ fontSize: 10, color: 'var(--color-text-muted)', fontFamily: 'var(--font-ui)', marginTop: 2 }}>{s.l}</div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Segment breakdown */}
            {detail.segments && detail.segments.length > 0 && (
              <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-border-subtle)' }}>
                <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--fw-medium)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)', marginBottom: 10 }}>By Segment</div>
                {detail.segments.map(seg => (
                  <div key={seg.name} style={{ marginBottom: 7 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-ui)' }}>{seg.name}</span>
                      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-accent)', fontFamily: 'var(--font-ui)', fontWeight: 'var(--fw-medium)' }}>{seg.done}/{seg.total}</span>
                    </div>
                    <div style={{ height: 4, background: 'var(--color-border)', borderRadius: 2 }}>
                      <motion.div initial={{ width: 0 }} animate={{ width: `${Math.round((seg.done/seg.total)*100)}%` }} transition={{ duration: 0.55, ease: 'easeOut' }}
                        style={{ height: '100%', background: 'var(--color-accent)', borderRadius: 2 }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Recent activity */}
            <div style={{ padding: '12px 16px', flex: 1, overflowY: 'auto' }}>
              <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--fw-medium)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)', marginBottom: 10 }}>Recent Activity</div>
              {detail.recentActivity.map((act, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '8px 0', borderBottom: i < detail.recentActivity.length - 1 ? '1px solid var(--color-border-subtle)' : 'none' }}>
                  <div style={{ width: 26, height: 26, borderRadius: 'var(--radius-lg)', background: 'var(--color-accent-light)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <CheckSquare size={13} color="var(--color-accent)" />
                  </div>
                  <div>
                    <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--fw-medium)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)' }}>+{act.count} tasks checked</div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)', fontFamily: 'var(--font-ui)' }}>{act.note}</div>
                    <div style={{ fontSize: 10, color: 'var(--color-text-muted)', fontFamily: 'var(--font-ui)', marginTop: 1 }}>{act.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
