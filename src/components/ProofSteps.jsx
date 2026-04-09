import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function ProofSteps({ language, inputString, x, y, z, pumpCount, pumpingLength, isInLanguage }) {
  const steps = useMemo(() => {
    if (!language || !inputString) return [];

    const pumpedStr = x + y.repeat(pumpCount) + z;
    const inLang = language.checkMembership(pumpedStr);

    return [
      {
        title: 'Assume L is regular',
        detail: `Assume ${language.formal} is regular. Then ∃ pumping length p.`,
        status: 'completed'
      },
      {
        title: 'Set pumping length',
        detail: `Let p = ${pumpingLength}`,
        status: 'completed'
      },
      {
        title: 'Choose string w ∈ L',
        detail: `w = "${inputString}" (|w| = ${inputString.length} ≥ p = ${pumpingLength} ✓)`,
        status: inputString ? 'completed' : 'pending'
      },
      {
        title: 'Decompose w = xyz',
        detail: `x = "${x}", y = "${y}", z = "${z}"`,
        status: (x !== undefined && y) ? 'completed' : 'pending'
      },
      {
        title: 'Verify constraints',
        detail: `|xy| = ${x.length + y.length} ≤ ${pumpingLength} ${x.length + y.length <= pumpingLength ? '✓' : '✗'} | |y| = ${y.length} > 0 ${y.length > 0 ? '✓' : '✗'}`,
        status: (x.length + y.length <= pumpingLength && y.length > 0) ? 'completed' : 'pending'
      },
      {
        title: `Pump with i = ${pumpCount}`,
        detail: `xy${superscript(pumpCount)}z = "${pumpedStr}" (length ${pumpedStr.length})`,
        status: 'active'
      },
      {
        title: 'Check membership',
        detail: inLang
          ? `"${pumpedStr}" ∈ L — No contradiction for i=${pumpCount}`
          : `"${pumpedStr}" ∉ L — Contradiction found at i=${pumpCount}!`,
        status: inLang ? 'completed' : 'contradiction'
      },
      ...((!inLang && !language.isRegular) ? [{
        title: 'Conclusion',
        detail: `The assumption that L is regular leads to a contradiction. Therefore, ${language.formal} is NOT regular. ∎`,
        status: 'conclusion'
      }] : [])
    ];
  }, [language, inputString, x, y, z, pumpCount, pumpingLength]);

  return (
    <div className="glass-card proof-steps">
      <div className="section-label">Proof Walkthrough</div>
      <div className="proof-steps__list">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            className={`proof-step ${
              step.status === 'active' ? 'proof-step--active' :
              step.status === 'completed' ? 'proof-step--completed' : ''
            }`}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <div className="proof-step__number" style={
              step.status === 'contradiction' ? { background: 'var(--color-error-bg)', borderColor: 'var(--color-error)', color: 'var(--color-error)', boxShadow: '0 0 12px rgba(239,68,68,0.3)' } :
              step.status === 'conclusion' ? { background: 'rgba(245,158,11,0.1)', borderColor: 'var(--color-y)', color: 'var(--color-y)', boxShadow: '0 0 12px var(--color-y-glow)' } :
              {}
            }>
              {step.status === 'completed' ? '✓' :
               step.status === 'contradiction' ? '✗' :
               step.status === 'conclusion' ? '∎' :
               i + 1}
            </div>
            <div className="proof-step__content">
              <div className="proof-step__title" style={
                step.status === 'contradiction' ? { color: 'var(--color-error)' } :
                step.status === 'conclusion' ? { color: 'var(--color-y)' } :
                {}
              }>{step.title}</div>
              <div className="proof-step__detail">{step.detail}</div>
            </div>
          </motion.div>
        ))}
        {steps.length === 0 && (
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontStyle: 'italic', padding: 'var(--space-md)' }}>
            Select a language and enter a string to begin the proof
          </div>
        )}
      </div>
    </div>
  );
}

function superscript(n) {
  const sup = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  return String(n).split('').map(d => sup[d] || d).join('');
}
