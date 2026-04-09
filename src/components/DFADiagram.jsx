import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Dynamic DFA Intuition Diagram.
 * Adapts to the current language, decomposition, and pump count.
 * Shows the conceptual cycle mechanism and why pumping works/breaks.
 */
export default function DFADiagram({ x, y, z, pumpCount, language }) {
  // Build the character flow labels for each path segment
  const xChars = useMemo(() => [...(x || '')], [x]);
  const yChars = useMemo(() => [...(y || '')], [y]);
  const zChars = useMemo(() => [...(z || '')], [z]);

  // Generate cycle copies for visual
  const cycleRepetitions = Math.min(pumpCount, 4); // cap visual at 4

  // Positions
  const startX = 60;
  const q0X = 100;
  const q1X = 220;
  const cycleTopY = 36;
  const pathY = 120;
  const qfX = 380;

  // Colors
  const xColor = '#6366f1';
  const yColor = '#f59e0b';
  const zColor = '#14b8a6';

  // Build the token display for each part
  const TokenList = ({ chars, color, maxShow = 6 }) => {
    const display = chars.length > maxShow 
      ? [...chars.slice(0, maxShow - 1), '…'] 
      : chars;
    return display.map((ch, i) => (
      <tspan key={i} fill={color} fontFamily="'JetBrains Mono', monospace" fontSize="10" fontWeight="600">
        {ch}
      </tspan>
    ));
  };

  const isRegular = language?.isRegular;

  return (
    <div className="glass-card dfa-diagram">
      <div className="section-label">DFA Intuition — The Cycle</div>
      <svg viewBox="0 0 480 230" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="glow-x">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="glow-y">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="glow-z">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <marker id="arrX" viewBox="0 0 10 7" refX="10" refY="3.5" markerWidth="8" markerHeight="6" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill={xColor} />
          </marker>
          <marker id="arrY" viewBox="0 0 10 7" refX="10" refY="3.5" markerWidth="8" markerHeight="6" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill={yColor} />
          </marker>
          <marker id="arrZ" viewBox="0 0 10 7" refX="10" refY="3.5" markerWidth="8" markerHeight="6" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill={zColor} />
          </marker>
          <marker id="arrG" viewBox="0 0 10 7" refX="10" refY="3.5" markerWidth="8" markerHeight="6" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#555" />
          </marker>
        </defs>

        {/* --- Start arrow --- */}
        <motion.line x1="40" y1={pathY} x2={q0X - 18} y2={pathY}
          stroke="#555" strokeWidth="1.5" markerEnd="url(#arrG)"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 0.4 }} />
        <text x="38" y={pathY - 12} fill="#55556a" fontSize="9" textAnchor="middle">start</text>

        {/* --- State q₀ --- */}
        <motion.circle cx={q0X} cy={pathY} r="20"
          fill="rgba(99,102,241,0.08)" stroke={xColor} strokeWidth="1.5"
          filter="url(#glow-x)"
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ delay: 0.15, type: 'spring' }} />
        <text x={q0X} y={pathY + 4} textAnchor="middle" fill={xColor}
          fontSize="12" fontWeight="600" fontFamily="'JetBrains Mono', monospace">q₀</text>

        {/* --- Path x: q₀ → q₁ with actual characters --- */}
        <motion.line x1={q0X + 20} y1={pathY} x2={q1X - 20} y2={pathY}
          stroke={xColor} strokeWidth="2" markerEnd="url(#arrX)"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }} />
        {/* x label with actual characters */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          <text x={(q0X + q1X) / 2} y={pathY - 14} textAnchor="middle" fill={xColor}
            fontSize="10" fontWeight="600" fontFamily="'JetBrains Mono', monospace">
            x = "{x || ''}"
          </text>
          {/* Character tokens flowing along the path */}
          {xChars.slice(0, 5).map((ch, i) => (
            <motion.g key={`xch-${i}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.08 }}>
              <rect x={q0X + 28 + i * 16} y={pathY + 6} width="14" height="14" rx="3"
                fill="rgba(99,102,241,0.12)" stroke="rgba(99,102,241,0.3)" strokeWidth="0.5" />
              <text x={q0X + 35 + i * 16} y={pathY + 16} textAnchor="middle"
                fill={xColor} fontSize="8" fontWeight="600" fontFamily="'JetBrains Mono', monospace">
                {ch}
              </text>
            </motion.g>
          ))}
        </motion.g>

        {/* --- State q₁ (cycle entry) --- */}
        <motion.circle cx={q1X} cy={pathY} r="20"
          fill="rgba(245,158,11,0.08)" stroke={yColor} strokeWidth="2"
          filter="url(#glow-y)"
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ delay: 0.4, type: 'spring' }} />
        <text x={q1X} y={pathY + 4} textAnchor="middle" fill={yColor}
          fontSize="12" fontWeight="600" fontFamily="'JetBrains Mono', monospace">q₁</text>

        {/* --- Cycle y: loop above q₁ --- */}
        <motion.path
          d={`M ${q1X + 12} ${pathY - 16} C ${q1X + 50} ${cycleTopY - 10}, ${q1X + 90} ${cycleTopY - 10}, ${q1X + 90} ${cycleTopY + 30}`}
          fill="none" stroke={yColor} strokeWidth="2"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }} />
        <motion.path
          d={`M ${q1X + 90} ${cycleTopY + 30} C ${q1X + 90} ${cycleTopY + 70}, ${q1X + 50} ${pathY - 5}, ${q1X + 16} ${pathY - 16}`}
          fill="none" stroke={yColor} strokeWidth="2" markerEnd="url(#arrY)"
          strokeDasharray={pumpCount === 0 ? "4 4" : "none"}
          strokeOpacity={pumpCount === 0 ? 0.3 : 1}
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }} />
        
        {/* Cycle label with characters */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0 }}>
          <text x={q1X + 90} y={cycleTopY - 2} textAnchor="middle" fill={yColor}
            fontSize="10" fontWeight="600" fontFamily="'JetBrains Mono', monospace">
            y = "{y || ''}"
          </text>
          {/* Character tokens in the cycle */}
          {yChars.slice(0, 4).map((ch, i) => (
            <motion.g key={`ych-${i}`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.1 + i * 0.08, type: 'spring' }}>
              <rect x={q1X + 40 + i * 16} y={cycleTopY + 10} width="14" height="14" rx="3"
                fill="rgba(245,158,11,0.12)" stroke="rgba(245,158,11,0.3)" strokeWidth="0.5" />
              <text x={q1X + 47 + i * 16} y={cycleTopY + 20} textAnchor="middle"
                fill={yColor} fontSize="8" fontWeight="600" fontFamily="'JetBrains Mono', monospace">
                {ch}
              </text>
            </motion.g>
          ))}
        </motion.g>

        {/* Pump count badge on cycle */}
        <AnimatePresence mode="wait">
          <motion.g key={pumpCount}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ type: 'spring', stiffness: 300 }}>
            <rect x={q1X + 88} y={cycleTopY + 34} width={pumpCount === 0 ? 50 : 28} height="18" rx="9"
              fill={pumpCount === 0 ? 'rgba(239,68,68,0.15)' : 'rgba(245,158,11,0.15)'}
              stroke={pumpCount === 0 ? '#ef4444' : yColor} strokeWidth="1" />
            <text x={q1X + (pumpCount === 0 ? 113 : 102)} y={cycleTopY + 47} textAnchor="middle"
              fill={pumpCount === 0 ? '#ef4444' : yColor}
              fontSize="10" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
              {pumpCount === 0 ? 'skip' : `×${pumpCount}`}
            </text>
          </motion.g>
        </AnimatePresence>

        {/* --- Path z: q₁ → qf with actual characters --- */}
        <motion.line x1={q1X + 20} y1={pathY} x2={qfX - 22} y2={pathY}
          stroke={zColor} strokeWidth="2" markerEnd="url(#arrZ)"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>
          <text x={(q1X + qfX) / 2} y={pathY - 14} textAnchor="middle" fill={zColor}
            fontSize="10" fontWeight="600" fontFamily="'JetBrains Mono', monospace">
            z = "{z ? (z.length > 6 ? z.slice(0, 5) + '…' : z) : ''}"
          </text>
          {/* Character tokens along z path */}
          {zChars.slice(0, 6).map((ch, i) => (
            <motion.g key={`zch-${i}`}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4 + i * 0.06 }}>
              <rect x={q1X + 35 + i * 16} y={pathY + 6} width="14" height="14" rx="3"
                fill="rgba(20,184,166,0.12)" stroke="rgba(20,184,166,0.3)" strokeWidth="0.5" />
              <text x={q1X + 42 + i * 16} y={pathY + 16} textAnchor="middle"
                fill={zColor} fontSize="8" fontWeight="600" fontFamily="'JetBrains Mono', monospace">
                {ch}
              </text>
            </motion.g>
          ))}
        </motion.g>

        {/* --- Accept state qf (double circle) --- */}
        <motion.circle cx={qfX} cy={pathY} r="20"
          fill="rgba(20,184,166,0.08)" stroke={zColor} strokeWidth="1.5"
          filter="url(#glow-z)"
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ delay: 1.3, type: 'spring' }} />
        <motion.circle cx={qfX} cy={pathY} r="15"
          fill="none" stroke={zColor} strokeWidth="1"
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ delay: 1.4, type: 'spring' }} />
        <text x={qfX} y={pathY + 4} textAnchor="middle" fill={zColor}
          fontSize="11" fontWeight="600" fontFamily="'JetBrains Mono', monospace">
          q<tspan baselineShift="sub" fontSize="8">f</tspan>
        </text>

        {/* --- Bottom: dynamic explanation based on language --- */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>
          {/* Divider line */}
          <line x1="20" y1="165" x2="460" y2="165" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

          {/* Explanation text adapts to language */}
          {language && (
            <>
              <text x="240" y="183" textAnchor="middle" fill="#8888a8" fontSize="10"
                fontFamily="'Inter', sans-serif">
                {isRegular
                  ? `${language.name} is regular → a DFA exists → the cycle (y) can be pumped freely`
                  : `${language.name} is NOT regular → no DFA can recognize it`}
              </text>
              <text x="240" y="200" textAnchor="middle"
                fill={isRegular ? '#22c55e' : '#ef4444'} fontSize="10" fontWeight="600"
                fontFamily="'Inter', sans-serif">
                {isRegular
                  ? `Pumping y="${y}" ×${pumpCount} keeps the string in L ✓`
                  : pumpCount === 1
                    ? `Try pumping y="${y}" with different i values to find a contradiction`
                    : `Pumping y="${y}" ×${pumpCount} ${
                        language.checkMembership((x || '') + (y || '').repeat(pumpCount) + (z || ''))
                          ? 'still in L (try other i values)'
                          : 'breaks the language property → ∉ L ✗'
                      }`
                }
              </text>
            </>
          )}

          {/* Pigeonhole principle note */}
          <text x="240" y="222" textAnchor="middle" fill="#55556a" fontSize="8.5"
            fontFamily="'Inter', sans-serif" fontStyle="italic">
            Pigeonhole: A DFA with p states must revisit a state on strings of length ≥ p, creating a cycle
          </text>
        </motion.g>
      </svg>
    </div>
  );
}
