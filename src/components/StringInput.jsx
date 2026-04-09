import React, { useMemo } from 'react';
import { validateAlphabet } from '../logic/languages';

export default function StringInput({
  language,
  inputString,
  onStringChange,
  pumpingLength,
  onPumpingLengthChange
}) {
  const validation = useMemo(() => {
    if (!language || !inputString) {
      return { valid: false, message: 'Enter a string to analyze', type: 'neutral' };
    }

    if (!validateAlphabet(inputString, language.alphabet)) {
      return {
        valid: false,
        message: `Invalid characters. Alphabet: {${language.alphabet.join(', ')}}`,
        type: 'invalid'
      };
    }

    if (inputString.length < pumpingLength) {
      return {
        valid: false,
        message: `String length (${inputString.length}) must be ≥ pumping length p (${pumpingLength})`,
        type: 'invalid'
      };
    }

    const inLanguage = language.checkMembership(inputString);
    if (!inLanguage) {
      return {
        valid: false,
        message: `"${inputString}" ∉ L — string is not in the language`,
        type: 'invalid'
      };
    }

    return {
      valid: true,
      message: `"${inputString}" ∈ L — valid string (length ${inputString.length})`,
      type: 'valid'
    };
  }, [language, inputString, pumpingLength]);

  const handleUseSuggested = () => {
    if (language) {
      onStringChange(language.suggestedString(pumpingLength));
    }
  };

  return (
    <div className="config-panel">
      <div className="glass-card config-section">
        <div className="config-section__title">
          <span>📝</span> Input String (w)
        </div>
        <div className="input-group">
          <label htmlFor="string-input">
            Enter a string w ∈ L with |w| ≥ p
          </label>
          <input
            id="string-input"
            type="text"
            className="text-input"
            value={inputString}
            onChange={(e) => onStringChange(e.target.value)}
            placeholder={language ? `e.g. ${language.suggestedString(pumpingLength)}` : 'Select a language first'}
            disabled={!language}
            spellCheck={false}
            autoComplete="off"
          />
          <div className={`input-feedback input-feedback--${validation.type === 'valid' ? 'valid' : validation.type === 'invalid' ? 'invalid' : ''}`}>
            {validation.type === 'valid' && <span>✓</span>}
            {validation.type === 'invalid' && <span>✗</span>}
            {validation.message}
          </div>
          {language && (
            <button
              className="pump-btn"
              onClick={handleUseSuggested}
              style={{ alignSelf: 'flex-start', marginTop: '4px' }}
            >
              Use suggested string
            </button>
          )}
        </div>
      </div>

      <div className="glass-card config-section">
        <div className="config-section__title">
          <span>⚙️</span> Pumping Length (p)
        </div>
        <div className="slider-group">
          <div className="slider-header">
            <label htmlFor="pumping-length" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              Pumping length determines max |xy|
            </label>
            <span className="slider-value">p = {pumpingLength}</span>
          </div>
          <input
            id="pumping-length"
            type="range"
            min={1}
            max={8}
            value={pumpingLength}
            onChange={(e) => onPumpingLengthChange(parseInt(e.target.value))}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: 'var(--text-muted)' }}>
            <span>1</span>
            <span>8</span>
          </div>
        </div>
      </div>
    </div>
  );
}
