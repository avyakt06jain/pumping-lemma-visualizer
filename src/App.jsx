import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './App.css';

import Header from './components/Header';
import LanguageSelector from './components/LanguageSelector';
import StringInput from './components/StringInput';
import DecompositionView from './components/DecompositionView';
import PumpingControls from './components/PumpingControls';
import PumpingAnimation from './components/PumpingAnimation';
import ProofSteps from './components/ProofSteps';
import DFADiagram from './components/DFADiagram';
import ResultPanel from './components/ResultPanel';

import languages, { getLanguageById, validateAlphabet } from './logic/languages';

export default function App() {
  const [selectedLangId, setSelectedLangId] = useState(null);
  const [inputString, setInputString] = useState('');
  const [pumpingLength, setPumpingLength] = useState(3);
  const [xLen, setXLen] = useState(0);
  const [yLen, setYLen] = useState(1);
  const [pumpCount, setPumpCount] = useState(1);

  const language = useMemo(() => getLanguageById(selectedLangId), [selectedLangId]);

  // When language changes, auto-populate suggested string and reset decomposition
  useEffect(() => {
    if (language) {
      const p = language.defaultPumpingLength || 3;
      setPumpingLength(p);
      const suggested = language.suggestedString(p);
      setInputString(suggested);
      setXLen(0);
      setYLen(1);
      setPumpCount(1);
    }
  }, [language]);

  // When pumping length changes, update suggested string and reset decomposition
  useEffect(() => {
    if (language) {
      const suggested = language.suggestedString(pumpingLength);
      setInputString(suggested);
      setXLen(0);
      setYLen(Math.min(yLen, pumpingLength));
      setPumpCount(1);
    }
  }, [pumpingLength]);

  // Ensure xLen + yLen stays within bounds when string changes
  useEffect(() => {
    if (inputString) {
      const maxXY = Math.min(pumpingLength, inputString.length);
      if (xLen + yLen > maxXY) {
        setXLen(0);
        setYLen(Math.min(1, maxXY));
      }
    }
  }, [inputString]);

  // Compute decomposition
  const x = inputString.substring(0, xLen);
  const y = inputString.substring(xLen, xLen + yLen);
  const z = inputString.substring(xLen + yLen);

  // Validity check
  const isValidConfig = useMemo(() => {
    if (!language || !inputString) return false;
    if (!validateAlphabet(inputString, language.alphabet)) return false;
    if (inputString.length < pumpingLength) return false;
    if (!language.checkMembership(inputString)) return false;
    if (yLen < 1) return false;
    if (xLen + yLen > pumpingLength) return false;
    return true;
  }, [language, inputString, pumpingLength, xLen, yLen]);

  const pumpedStr = useMemo(() => {
    if (!isValidConfig) return '';
    return x + y.repeat(pumpCount) + z;
  }, [x, y, z, pumpCount, isValidConfig]);

  const isInLanguage = useMemo(() => {
    if (!language || !pumpedStr) return null;
    return language.checkMembership(pumpedStr);
  }, [language, pumpedStr]);

  const handleLanguageSelect = useCallback((id) => {
    setSelectedLangId(id);
  }, []);

  return (
    <div className="app">
      <Header />

      <LanguageSelector
        languages={languages}
        selectedId={selectedLangId}
        onSelect={handleLanguageSelect}
      />

      <AnimatePresence>
        {language && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {/* String Input + Pumping Length */}
            <StringInput
              language={language}
              inputString={inputString}
              onStringChange={setInputString}
              pumpingLength={pumpingLength}
              onPumpingLengthChange={setPumpingLength}
            />

            {isValidConfig && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)', marginTop: 'var(--space-xl)' }}
              >
                {/* Decomposition */}
                <DecompositionView
                  inputString={inputString}
                  xLen={xLen}
                  yLen={yLen}
                  pumpingLength={pumpingLength}
                  onXLenChange={setXLen}
                  onYLenChange={setYLen}
                />

                {/* Two-column workspace */}
                <div className="main-workspace">
                  <div className="workspace-left">
                    {/* Pumping Controls */}
                    <PumpingControls
                      pumpCount={pumpCount}
                      onPumpCountChange={setPumpCount}
                      maxPump={7}
                    />

                    {/* Pumping Animation */}
                    <PumpingAnimation
                      x={x}
                      y={y}
                      z={z}
                      pumpCount={pumpCount}
                      language={language}
                    />
                  </div>

                  <div className="workspace-right">
                    {/* Proof Steps */}
                    <ProofSteps
                      language={language}
                      inputString={inputString}
                      x={x}
                      y={y}
                      z={z}
                      pumpCount={pumpCount}
                      pumpingLength={pumpingLength}
                      isInLanguage={isInLanguage}
                    />

                    {/* DFA Diagram */}
                    <DFADiagram
                      x={x}
                      y={y}
                      z={z}
                      pumpCount={pumpCount}
                      language={language}
                    />
                  </div>
                </div>

                {/* Results */}
                <ResultPanel
                  x={x}
                  y={y}
                  z={z}
                  language={language}
                  pumpingLength={pumpingLength}
                />
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        padding: 'var(--space-xl) 0',
        color: 'var(--text-muted)',
        fontSize: '0.75rem',
        borderTop: '1px solid var(--glass-border)'
      }}>
        Pumping Lemma Visualizer — Theory of Automata & Formal Languages
      </footer>
    </div>
  );
}
