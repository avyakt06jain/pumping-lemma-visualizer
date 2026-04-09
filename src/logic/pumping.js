/**
 * Pumping engine for the Pumping Lemma Visualizer.
 * Handles pumping strings, checking membership, and finding counterexamples.
 */

import { generateAllDecompositions } from './decomposition.js';

/**
 * Produce the pumped string xy^iz.
 * 
 * @param {string} x - Prefix
 * @param {string} y - Pump section
 * @param {string} z - Suffix
 * @param {number} i - Pump count (i >= 0)
 * @returns {string} The pumped string
 */
export function pumpString(x, y, z, i) {
  return x + y.repeat(i) + z;
}

/**
 * Generate character-level detail for a pumped string.
 * Each character is tagged with its origin: 'x', 'y-copy-N', or 'z'.
 * 
 * @param {string} x - Prefix
 * @param {string} y - Pump section
 * @param {string} z - Suffix
 * @param {number} i - Pump count
 * @returns {Array<{char: string, origin: string, colorGroup: string}>}
 */
export function pumpStringDetailed(x, y, z, i) {
  const result = [];

  for (let c = 0; c < x.length; c++) {
    result.push({ char: x[c], origin: 'x', colorGroup: 'x' });
  }

  for (let copy = 1; copy <= i; copy++) {
    for (let c = 0; c < y.length; c++) {
      result.push({
        char: y[c],
        origin: `y-copy-${copy}`,
        colorGroup: 'y'
      });
    }
  }

  for (let c = 0; c < z.length; c++) {
    result.push({ char: z[c], origin: 'z', colorGroup: 'z' });
  }

  return result;
}

/**
 * Check membership of a pumped string in a language.
 * 
 * @param {string} pumpedStr - The pumped string xy^iz
 * @param {object} language - Language definition with checkMembership method
 * @returns {boolean}
 */
export function checkMembership(pumpedStr, language) {
  return language.checkMembership(pumpedStr);
}

/**
 * Test pumping for a range of i values on a specific decomposition.
 * 
 * @param {string} x
 * @param {string} y
 * @param {string} z
 * @param {object} language
 * @param {number} maxI - Maximum i to test (default 5)
 * @returns {Array<{i: number, pumpedString: string, length: number, inLanguage: boolean}>}
 */
export function testPumpingRange(x, y, z, language, maxI = 5) {
  const results = [];

  for (let i = 0; i <= maxI; i++) {
    const pumped = pumpString(x, y, z, i);
    results.push({
      i,
      pumpedString: pumped,
      length: pumped.length,
      inLanguage: language.checkMembership(pumped)
    });
  }

  return results;
}

/**
 * Find a counterexample i that violates membership for a given decomposition.
 * Returns null if no counterexample found within range.
 * 
 * @param {string} x
 * @param {string} y
 * @param {string} z
 * @param {object} language
 * @param {number} maxI
 * @returns {number|null} The counterexample i, or null
 */
export function findCounterexample(x, y, z, language, maxI = 10) {
  for (let i = 0; i <= maxI; i++) {
    const pumped = pumpString(x, y, z, i);
    if (!language.checkMembership(pumped)) {
      return i;
    }
  }
  return null;
}

/**
 * Run a full proof analysis for a language.
 * Tests all decompositions and reports results.
 * 
 * @param {string} str - The chosen string w
 * @param {object} language - Language definition
 * @param {number} p - Pumping length
 * @returns {{
 *   string: string,
 *   pumpingLength: number,
 *   totalDecompositions: number,
 *   decompositionResults: Array,
 *   allHaveCounterexample: boolean,
 *   conclusion: string
 * }}
 */
export function runFullProof(str, language, p) {
  const decompositions = generateAllDecompositions(str, p);

  const decompositionResults = decompositions.map(({ x, y, z, xLen, yLen }) => {
    const counterexample = findCounterexample(x, y, z, language);
    const pumpResults = testPumpingRange(x, y, z, language, 5);

    return {
      x,
      y,
      z,
      xLen,
      yLen,
      counterexampleI: counterexample,
      hasCounterexample: counterexample !== null,
      pumpResults
    };
  });

  const allHaveCounterexample = decompositionResults.every(d => d.hasCounterexample);

  let conclusion;
  if (allHaveCounterexample && decompositionResults.length > 0) {
    conclusion = `Every valid decomposition of "${str}" leads to a contradiction. This proves the language is NOT regular.`;
  } else if (!allHaveCounterexample && !language.isRegular) {
    conclusion = `Some decompositions don't produce counterexamples within the tested range, but the language is known to be non-regular. Try a different string or larger pumping length.`;
  } else {
    conclusion = `No contradictions found — pumping preserves membership for all tested decompositions. This is consistent with the language being regular.`;
  }

  return {
    string: str,
    pumpingLength: p,
    totalDecompositions: decompositions.length,
    decompositionResults,
    allHaveCounterexample,
    conclusion
  };
}
