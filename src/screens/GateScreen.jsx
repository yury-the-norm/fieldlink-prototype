import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import logoImg from '../assets/logo.png';

const APP_PASSWORD = import.meta.env.VITE_APP_PASSWORD || 'fieldlink2025';

export default function GateScreen({ onSuccess }) {
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState(false);
  const [shaking, setShaking] = useState(false);

  const handleSubmit = () => {
    if (password === APP_PASSWORD) { onSuccess(); return; }
    setError(true); setShaking(true);
    setTimeout(() => setShaking(false), 500);
    setTimeout(() => setError(false), 3000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{ width: '100%', height: '100%', background: 'var(--color-bg-page)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <motion.div
        animate={shaking ? { x: [0,-10,10,-8,8,-4,4,0], transition: { duration: 0.45 } } : {}}
        style={{ background: 'var(--color-bg-card)', borderRadius: 'var(--radius-xl)', padding: '40px 36px', width: '360px', boxShadow: 'var(--shadow-md)', display: 'flex', flexDirection: 'column', alignItems: 'center', border: '1px solid var(--color-border)' }}
      >
        {/* Logo */}
        <img src={logoImg} alt="FieldLINK" style={{ width: '160px', objectFit: 'contain', marginBottom: '32px' }} />

        {/* Email field */}
        <div style={{ width: '100%', marginBottom: '12px' }}>
          <label style={{ display: 'block', fontSize: 'var(--text-base)', fontWeight: 'var(--fw-medium)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)', marginBottom: '6px' }}>Email</label>
          <input type="email" placeholder="Enter your email address"
            style={{ width: '100%', padding: '9px 12px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', fontSize: 'var(--text-base)', fontFamily: 'var(--font-ui)', color: 'var(--color-text-primary)', background: 'var(--color-bg-card)', outline: 'none', transition: 'border-color 0.15s' }}
            onFocus={e => e.target.style.borderColor = 'var(--color-accent)'}
            onBlur={e => e.target.style.borderColor = 'var(--color-border)'} />
        </div>

        {/* Password field */}
        <div style={{ width: '100%', marginBottom: '20px' }}>
          <label style={{ display: 'block', fontSize: 'var(--text-base)', fontWeight: 'var(--fw-medium)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)', marginBottom: '6px' }}>Password</label>
          <div style={{ position: 'relative' }}>
            <input
              type={showPw ? 'text' : 'password'}
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              style={{ width: '100%', padding: '9px 40px 9px 12px', border: `1px solid ${error ? 'var(--color-status-red)' : 'var(--color-border)'}`, borderRadius: 'var(--radius-lg)', fontSize: 'var(--text-base)', fontFamily: 'var(--font-ui)', color: 'var(--color-text-primary)', background: 'var(--color-bg-card)', outline: 'none', transition: 'border-color 0.15s' }}
              onFocus={e => { if (!error) e.target.style.borderColor = 'var(--color-accent)'; }}
              onBlur={e => { if (!error) e.target.style.borderColor = 'var(--color-border)'; }}
            />
            <button onClick={() => setShowPw(v => !v)} style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)', display: 'flex' }}>
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          <AnimatePresence>
            {error && (
              <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                style={{ marginTop: '6px', fontSize: 'var(--text-sm)', color: 'var(--color-status-red)', fontFamily: 'var(--font-ui)' }}>
                Incorrect password. Please try again.
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Button */}
        <motion.button onClick={handleSubmit} whileHover={{ background: 'var(--color-primary-hover)' }} whileTap={{ scale: 0.99 }}
          style={{ width: '100%', padding: '10px', background: 'var(--color-primary)', border: 'none', borderRadius: 'var(--radius-lg)', color: '#fff', fontSize: 'var(--text-base)', fontWeight: 'var(--fw-medium)', fontFamily: 'var(--font-ui)', cursor: 'pointer', transition: 'background 0.15s', letterSpacing: '0.01em' }}>
          Sign in
        </motion.button>

        <button style={{ background: 'none', border: 'none', marginTop: '16px', cursor: 'pointer', fontSize: 'var(--text-base)', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-ui)' }}>
          Reset Password
        </button>
      </motion.div>
    </motion.div>
  );
}
