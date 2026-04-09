import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { testPumpingRange, findCounterexample } from '../logic/pumping';

export default function ResultPanel({ x, y, z, language, pumpingLength }) {
  const results = useMemo(() => {
    if (!language || !y) return null;
    return testPumpingRange(x, y, z, language, 5);
  }, [x, y, z, language]);

  const counterexample = useMemo(() => {
    if (!language || !y) return null;
    return findCounterexample(x, y, z, language, 10);
  }, [x, y, z, language]);

  if (!results) return null;

  const hasContradiction = counterexample !== null;

  return (
    <motion.div
      className="glass-card result-panel"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="section-label">Results Summary</div>

      <div style={{ overflowX: 'auto' }}>
        <table className="result-table">
          <thead>
            <tr>
              <th>i</th>
              <th>Pumped String (xy<sup>i</sup>z)</th>
              <th>Length</th>
              <th>∈ L?</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <motion.tr
                key={r.i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: r.i * 0.05 }}
              >
                <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{r.i}</td>
                <td style={{ maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {r.pumpedString || '(empty)'}
                </td>
                <td>{r.length}</td>
                <td className={r.inLanguage ? 'in-lang' : 'not-in-lang'}>
                  {r.inLanguage ? '✓ Yes' : '✗ No'}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Conclusion */}
      <motion.div
        className={`result-conclusion ${hasContradiction ? 'result-conclusion--contradiction' : 'result-conclusion--no-contradiction'}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {hasContradiction ? (
          <>
            <strong>⚡ Contradiction found at i = {counterexample}!</strong>
            <br />
            Pumping y = "{y}" with i = {counterexample} produces a string not in L.
            {!language.isRegular && (
              <>
                <br />
                This confirms that {language.formal} is <strong>not regular</strong>.
              </>
            )}
          </>
        ) : (
          <>
            <strong>✓ No contradiction found</strong>
            <br />
            All tested pump values produce strings that remain in L.
            {language.isRegular && ' This is expected — the language is regular.'}
          </>
        )}
      </motion.div>

      {/* Language explanation */}
      <div className="explanation" style={{ padding: 'var(--space-md) 0 0 0' }}>
        <div className="explanation__title">📚 Why does this happen?</div>
        <div className="explanation__text">{language.explanation}</div>
        <div className="explanation__note">{language.proofNote}</div>
      </div>
    </motion.div>
  );
}
