export default function AnnotationOverlay({ visible }) {
  if (!visible) return null;
  const badges = [
    { id: 'SCR-01',               x: 8,   y: 8   },
    { id: 'P1 · Project Details', x: 190, y: 58  },
    { id: 'P2 · Sched. Health',   x: 190, y: 230 },
    { id: 'P3 · Turn Dates',      x: 190, y: 405 },
    { id: 'P4 · Project Team',    x: 560, y: 58  },
    { id: 'P5 · Task Report',     x: 560, y: 455 },
    { id: 'P6 · Milestones',      x: 900, y: 455 },
    { id: 'NAV',                  x: 8,   y: 300 },
  ];
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 999 }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,71,241,0.03)', border: '2px solid rgba(0,71,241,0.25)' }} />
      {badges.map(b => (
        <div key={b.id} style={{ position: 'absolute', left: b.x, top: b.y, background: 'rgba(0,71,241,0.88)', color: '#fff', fontSize: 9, fontWeight: 600, padding: '2px 6px', borderRadius: 3, fontFamily: "'SF Mono', monospace", whiteSpace: 'nowrap', boxShadow: '0 1px 4px rgba(0,0,0,0.25)' }}>
          {b.id}
        </div>
      ))}
      <div style={{ position: 'absolute', bottom: 8, right: 8, background: 'rgba(0,0,0,0.55)', color: '#fff', fontSize: 9, padding: '3px 8px', borderRadius: 4, fontFamily: 'var(--font-ui)' }}>
        Press M to toggle annotations
      </div>
    </div>
  );
}
