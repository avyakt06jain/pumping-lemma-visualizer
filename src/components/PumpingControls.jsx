import React from 'react';
import { motion } from 'framer-motion';

export default function PumpingControls({ pumpCount, onPumpCountChange, maxPump }) {
  const presets = [
    { i: 0, label: 'i=0 (remove y)' },
    { i: 1, label: 'i=1 (original)' },
    { i: 2, label: 'i=2' },
    { i: 3, label: 'i=3' },
    { i: 4, label: 'i=4' },
    { i: 5, label: 'i=5' },
  ];

  return (
    <div className="glass-card pumping-controls">
      <div className="section-label">Pump Count (i)</div>

      <div className="slider-group">
        <div className="slider-header">
          <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            Repeat y this many times in xy<sup>i</sup>z
          </label>
          <motion.span
            className="slider-value"
            key={pumpCount}
            initial={{ scale: 1.3 }}
            animate={{ scale: 1 }}
            style={{
              background: 'var(--color-y-bg)',
              color: 'var(--color-y)'
            }}
          >
            i = {pumpCount}
          </motion.span>
        </div>
        <input
          type="range"
          min={0}
          max={maxPump}
          value={pumpCount}
          onChange={(e) => onPumpCountChange(parseInt(e.target.value))}
          style={{ accentColor: 'var(--color-y)' }}
        />
      </div>

      <div className="pump-buttons">
        {presets.map(({ i, label }) => (
          <motion.button
            key={i}
            className={`pump-btn ${pumpCount === i ? 'pump-btn--active' : ''}`}
            onClick={() => onPumpCountChange(i)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {label}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
