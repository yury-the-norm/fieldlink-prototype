import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PieChart, Pie, Cell } from 'recharts';
import { BarChart2 } from 'lucide-react';
import { DATABASE_PROGRESS } from '../data/mockData';

const TABS = ['Total', 'Per Seg', 'Per Checklist', 'Per Task'];

function MatTab({ label, active, onClick }) {
  const [ripples, setRipples] = useState([]);
  const fire = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const id = Date.now();
    setRipples(p => [...p, { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
    setTimeout(() => setRipples(p => p.filter(x => x.id !== id)), 500);
    onClick();
  };
  return (
    <div onClick={fire} style={{ position: 'relative', overflow: 'hidden', padding: '0 14px', height: 36, display: 'flex', alignItems: 'center', cursor: 'pointer', borderBottom: `2px solid ${active ? 'var(--color-accent)' : 'transparent'}`, transition: 'border-color 0.18s' }}>
      <span style={{ fontSize: 'var(--text-sm)', fontFamily: 'var(--font-ui)', fontWeight: active ? 'var(--fw-medium)' : 'var(--fw-regular)', color: active ? 'var(--color-accent)' : 'var(--color-text-muted)', userSelect: 'none', transition: 'color 0.18s' }}>{label}</span>
      {ripples.map(r => (
        <motion.span key={r.id} initial={{ scale: 0, opacity: 0.2 }} animate={{ scale: 5, opacity: 0 }} transition={{ duration: 0.45 }}
          style={{ position: 'absolute', left: r.x - 8, top: r.y - 8, width: 16, height: 16, borderRadius: '50%', background: 'var(--color-accent)', pointerEvents: 'none' }} />
      ))}
    </div>
  );
}

function Donut({ value, tasks }) {
  const sz = 96;
  const data = [{ value, fill: 'var(--color-status-green)' }, { value: 100 - value, fill: 'var(--color-border)' }];
  return (
    <div style={{ position: 'relative', width: sz, height: sz, flexShrink: 0 }}>
      <PieChart width={sz} height={sz}>
        <Pie data={data} cx={sz/2-1} cy={sz/2-1} innerRadius={28} outerRadius={44} startAngle={90} endAngle={-270} dataKey="value" strokeWidth={0} animationBegin={0} animationDuration={900}>
          {data.map((e, i) => <Cell key={i} fill={e.fill} />)}
        </Pie>
      </PieChart>
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', textAlign: 'center', width: 52, pointerEvents: 'none' }}>
        <div style={{ fontSize: 9, color: 'var(--color-text-muted)', fontFamily: 'var(--font-ui)', lineHeight: 1.3 }}>Total Tasks</div>
        <div style={{ fontSize: 15, fontWeight: 'var(--fw-semi)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)', lineHeight: 1.1 }}>
          {(tasks || 2158).toLocaleString()}
        </div>
      </div>
    </div>
  );
}

function BarRow({ name, value, delay = 0 }) {
  return (
    <motion.div initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} transition={{ delay }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)' }}>{name}</span>
        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-accent)', fontFamily: 'var(--font-ui)', fontWeight: 'var(--fw-medium)' }}>{value}%</span>
      </div>
      <div style={{ height: 4, background: 'var(--color-border)', borderRadius: 2, overflow: 'hidden', marginBottom: 8 }}>
        <motion.div initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ duration: 0.55, delay, ease: 'easeOut' }}
          style={{ height: '100%', borderRadius: 2, background: value > 60 ? 'var(--color-status-green)' : 'var(--color-accent)' }} />
      </div>
    </motion.div>
  );
}

export default function DatabaseStatus() {
  const [tab, setTab] = useState(0);
  const d = DATABASE_PROGRESS;
  const legend = [
    { label: `Completed (${d.total.completed.toLocaleString()})`, color: 'var(--color-status-green)', solid: true },
    { label: 'Scheduled (1 920)', color: '#7BB8F0', solid: true },
    { label: `Remaining (${(d.total.tasks - d.total.completed).toLocaleString()})`, color: 'var(--color-border)', solid: false },
  ];
  return (
    <div style={{ background: 'var(--color-bg-card)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-card)', border: '1px solid var(--color-border)', display: 'flex', flexDirection: 'column', width: '100%', height: '100%', overflow: 'hidden' }}>
      <div style={{ height: 40, flexShrink: 0, display: 'flex', alignItems: 'center', padding: '0 14px', borderBottom: '1px solid var(--color-border-subtle)' }}>
        <BarChart2 size={13} color="var(--color-accent)" />
        <span style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-medium)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)', marginLeft: 7 }}>Task Report</span>
      </div>
      <div style={{ display: 'flex', borderBottom: '1px solid var(--color-border-subtle)', flexShrink: 0, paddingLeft: 2 }}>
        {TABS.map((t, i) => <MatTab key={t} label={t} active={tab === i} onClick={() => setTab(i)} />)}
      </div>
      <div style={{ flex: 1, padding: '10px 14px', overflow: 'hidden', minHeight: 0 }}>
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.12 }} style={{ height: '100%' }}>
            {tab === 0 && (
              <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                <Donut value={d.total.value} tasks={d.total.tasks} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {legend.map((l, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 10, height: 10, borderRadius: '50%', flexShrink: 0, background: l.solid ? l.color : 'transparent', border: l.solid ? 'none' : '1.5px solid #BBBBBB' }} />
                      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)' }}>{l.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {tab === 1 && d.segments.map((x,i)  => <BarRow key={x.id}   name={x.label} value={x.value} delay={i*0.04} />)}
            {tab === 2 && d.checklists.map((x,i) => <BarRow key={x.name} name={x.name}  value={x.value} delay={i*0.04} />)}
            {tab === 3 && d.tasks.map((x,i)       => <BarRow key={x.name} name={x.name}  value={x.value} delay={i*0.04} />)}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
