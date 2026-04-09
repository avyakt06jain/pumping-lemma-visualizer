import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { pumpStringDetailed, checkMembership } from '../logic/pumping';

export default function PumpingAnimation({ x, y, z, pumpCount, language }) {
  const detailed = useMemo(() => {
    return pumpStringDetailed(x, y, z, pumpCount);
  }, [x, y, z, pumpCount]);

  const pumpedStr = useMemo(() => {
    return x + y.repeat(pumpCount) + z;
  }, [x, y, z, pumpCount]);

  const isInLanguage = useMemo(() => {
    if (!language || pumpedStr === '') return null;
    return language.checkMembership(pumpedStr);
  }, [pumpedStr, language]);

  // Build formula display
  const formulaParts = [];
  if (x) formulaParts.push(<span key="x" className="fx">"{x}"</span>);
  if (pumpCount === 0) {
    formulaParts.push(<span key="y0" className="fy" style={{ textDecoration: 'line-through', opacity: 0.5 }}> "{y}" </span>);
  } else {
    for (let c = 0; c < pumpCount; c++) {
      if (c > 0) formulaParts.push(<span key={`dot${c}`} style={{ color: 'var(--text-muted)' }}>·</span>);
      formulaParts.push(<span key={`y${c}`} className="fy">"{y}"</span>);
    }
  }
  if (z) formulaParts.push(<span key="z" className="fz">"{z}"</span>);

  return (
    <div className="glass-card pumping-animation">
      <div className="section-label">Pumped String — xy<sup>{pumpCount}</sup>z</div>

      {/* Formula */}
      <div className="pump-anim__formula">
        xy<sup>{pumpCount}</sup>z = {formulaParts} = <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>"{pumpedStr}"</span>
        <span style={{ color: 'var(--text-muted)', marginLeft: '8px' }}>(length {pumpedStr.length})</span>
      </div>

      {/* Animated character tiles */}
      <div className="pump-anim__string-container">
        <AnimatePresence mode="popLayout">
          {detailed.length > 0 ? (
            detailed.map((ch, i) => (
              <motion.div
                key={`${ch.origin}-${i}`}
                className={`char-tile group-${ch.colorGroup}`}
                layout
                initial={{ opacity: 0, scale: 0, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0, y: -20 }}
                transition={{
                  type: 'spring',
                  stiffness: 400,
                  damping: 25,
                  delay: i * 0.015
                }}
                title={`${ch.char} (${ch.origin})`}
              >
                {ch.char}
              </motion.div>
            ))
          ) : (
            <motion.div
              className="pump-anim__empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {pumpCount === 0 ? 'y removed (i=0) → string = xz' : 'No characters to display'}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Membership verdict */}
      {isInLanguage !== null && (
        <motion.div
          className={`pump-anim__verdict ${isInLanguage ? 'pump-anim__verdict--in' : 'pump-anim__verdict--out'}`}
          key={`${pumpedStr}-${isInLanguage}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {isInLanguage ? (
            <>✓ "{pumpedStr}" ∈ L — String is in the language</>
          ) : (
            <>✗ "{pumpedStr}" ∉ L — String is NOT in the language — Contradiction!</>
          )}
        </motion.div>
      )}
    </div>
  );
}
