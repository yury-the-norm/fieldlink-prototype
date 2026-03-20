import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ZoomIn, ZoomOut } from 'lucide-react';

export default function PdfOverlay({ visible, onClose }) {
  return (
    <AnimatePresence>
      {visible && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}
            style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 60 }} />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            style={{ position: 'absolute', top: '4%', left: '10%', right: '10%', height: '90%', background: 'var(--color-bg-card)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-md)', zIndex: 70, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
          >
            {/* Toolbar */}
            <div style={{ height: 48, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', background: 'var(--color-primary)', flexShrink: 0 }}>
              <span style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-medium)', color: '#fff', fontFamily: 'var(--font-ui)' }}>Project Information Sheet.pdf</span>
              <div style={{ display: 'flex', gap: 4 }}>
                {[ZoomOut, ZoomIn, Download].map((Icon, i) => (
                  <motion.button key={i} whileHover={{ background: 'rgba(255,255,255,0.15)' }} whileTap={{ scale: 0.92 }}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 6, borderRadius: 'var(--radius-md)', display: 'flex', transition: 'background 0.12s' }}>
                    <Icon size={16} color="rgba(255,255,255,0.8)" />
                  </motion.button>
                ))}
                <motion.button whileHover={{ background: 'rgba(255,255,255,0.15)' }} whileTap={{ scale: 0.92 }} onClick={onClose}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 6, borderRadius: 'var(--radius-md)', display: 'flex', transition: 'background 0.12s' }}>
                  <X size={16} color="rgba(255,255,255,0.8)" />
                </motion.button>
              </div>
            </div>
            {/* Content */}
            <div style={{ flex: 1, background: '#E8E8E8', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', overflowY: 'auto', padding: 24 }}>
              <div style={{ width: '68%', background: 'var(--color-bg-card)', padding: '48px 40px', borderRadius: 4, boxShadow: '0 4px 20px rgba(0,0,0,0.1)', minHeight: '80%' }}>
                <div style={{ borderBottom: `3px solid var(--color-primary)`, paddingBottom: 20, marginBottom: 24 }}>
                  <div style={{ fontSize: 18, fontWeight: 'var(--fw-semi)', color: 'var(--color-primary)', fontFamily: 'var(--font-display)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Western National Builders</div>
                  <div style={{ fontSize: 11, color: 'var(--color-text-muted)', fontFamily: 'var(--font-ui)', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 3 }}>A Western National Group Company</div>
                </div>
                <div style={{ fontSize: 'var(--text-md)', fontWeight: 'var(--fw-semi)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)', marginBottom: 20 }}>Project Information Sheet — The Main Project</div>
                {[
                  ['Project Name','The Main Project'],['Location','Innovation District, Santa Clara'],['Unit Count','286 Units'],
                  ['NRSF','243,182 sqft'],['Construction Type','Type IIIA WRAP'],['General Contractor','Western National Builders'],
                  ['Project Manager','John Doe'],['TCO Target','December 22, 2025'],
                ].map(([l,v]) => (
                  <div key={l} style={{ display: 'flex', gap: 20, padding: '8px 0', borderBottom: '1px solid var(--color-border-subtle)' }}>
                    <span style={{ width: 140, flexShrink: 0, fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', fontFamily: 'var(--font-ui)', fontWeight: 'var(--fw-medium)' }}>{l}</span>
                    <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)' }}>{v}</span>
                  </div>
                ))}
                <div style={{ marginTop: 20, padding: 12, background: 'var(--color-accent-light)', borderRadius: 'var(--radius-lg)', borderLeft: `3px solid var(--color-accent)` }}>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-ui)' }}>Mock PDF viewer overlay for prototype demonstration purposes.</span>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
