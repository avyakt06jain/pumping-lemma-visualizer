import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { validateDecomposition } from '../logic/decomposition';

export default function DecompositionView({
  inputString,
  xLen,
  yLen,
  pumpingLength,
  onXLenChange,
  onYLenChange
}) {
  const maxXY = Math.min(pumpingLength, inputString.length);

  // Compute decomposition characters with color groups
  const chars = useMemo(() => {
    if (!inputString) return [];
    return [...inputString].map((ch, i) => {
      let group;
      if (i < xLen) group = 'x';
      else if (i < xLen + yLen) group = 'y';
      else group = 'z';
      return { char: ch, index: i, group };
    });
  }, [inputString, xLen, yLen]);

  const { valid, constraints } = validateDecomposition(xLen, yLen, pumpingLength);

  // Get decomposition strings for display
  const x = inputString.substring(0, xLen);
  const y = inputString.substring(xLen, xLen + yLen);
  const z = inputString.substring(xLen + yLen);

  return (
    <div className="glass-card decomposition">
      <div className="section-label">String Decomposition w = xyz</div>

      {/* Character tiles */}
      <div className="decomposition__string">
        <AnimatePresence mode="popLayout">
          {chars.map((ch, i) => (
            <motion.div
              key={`${i}-${ch.char}`}
              className={`char-tile group-${ch.group}`}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30, delay: i * 0.02 }}
              title={`Position ${i}: part ${ch.group}`}
            >
              {ch.char}
            </motion.div>
          ))}
        </AnimatePresence>
        {!inputString && (
          <div className="pump-anim__empty">Enter a string to see decomposition</div>
        )}
      </div>

      {/* Labels */}
      <div className="decomposition__labels">
        <div className="decomp-label">
          <div className="decomp-label__dot decomp-label__dot--x" />
          <span className="decomp-label__text">x = "{x}"</span>
        </div>
        <div className="decomp-label">
          <div className="decomp-label__dot decomp-label__dot--y" />
          <span className="decomp-label__text">y = "{y}"</span>
        </div>
        <div className="decomp-label">
          <div className="decomp-label__dot decomp-label__dot--z" />
          <span className="decomp-label__text">z = "{z}"</span>
        </div>
      </div>

      {/* Sliders */}
      {inputString && (
        <div className="decomposition__sliders">
          <div className="decomp-slider-row">
            <span className="decomp-slider-label decomp-slider-label--x">|x| = {xLen}</span>
            <input
              type="range"
              min={0}
              max={Math.max(0, maxXY - 1)}
              value={xLen}
              onChange={(e) => {
                const newXLen = parseInt(e.target.value);
                onXLenChange(newXLen);
                // Ensure yLen stays valid
                if (newXLen + yLen > maxXY) {
                  onYLenChange(Math.max(1, maxXY - newXLen));
                }
              }}
              style={{ '--thumb-color': 'var(--color-x)' }}
            />
          </div>
          <div className="decomp-slider-row">
            <span className="decomp-slider-label decomp-slider-label--y">|y| = {yLen}</span>
            <input
              type="range"
              min={1}
              max={Math.max(1, maxXY - xLen)}
              value={yLen}
              onChange={(e) => onYLenChange(parseInt(e.target.value))}
            />
          </div>
        </div>
      )}

      {/* Constraint checks */}
      <div className="decomposition__constraints">
        <div className={`constraint ${constraints.xyLeP ? 'constraint--met' : 'constraint--unmet'}`}>
          <span className="constraint__icon">{constraints.xyLeP ? '✓' : '✗'}</span>
          |xy| = {xLen + yLen} ≤ p = {pumpingLength}
        </div>
        <div className={`constraint ${constraints.yPositive ? 'constraint--met' : 'constraint--unmet'}`}>
          <span className="constraint__icon">{constraints.yPositive ? '✓' : '✗'}</span>
          |y| = {yLen} &gt; 0
        </div>
      </div>
    </div>
  );
}
