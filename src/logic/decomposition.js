/**
 * String decomposition logic for the Pumping Lemma.
 * Handles splitting strings into x, y, z parts with constraint validation.
 */

/**
 * Generate all valid decompositions of a string given pumping length p.
 * Constraints: |xy| <= p, |y| > 0
 * 
 * @param {string} str - The input string w
 * @param {number} p - The pumping length
 * @returns {Array<{x: string, y: string, z: string, xLen: number, yLen: number}>}
 */
export function generateAllDecompositions(str, p) {
  const decompositions = [];
  const maxXY = Math.min(p, str.length);

  for (let xLen = 0; xLen < maxXY; xLen++) {
    for (let yLen = 1; yLen <= maxXY - xLen; yLen++) {
      decompositions.push({
        x: str.substring(0, xLen),
        y: str.substring(xLen, xLen + yLen),
        z: str.substring(xLen + yLen),
        xLen,
        yLen
      });
    }
  }

  return decompositions;
}

/**
 * Get a specific decomposition of a string.
 * 
 * @param {string} str - The input string w
 * @param {number} xLen - Length of x
 * @param {number} yLen - Length of y
 * @returns {{x: string, y: string, z: string}}
 */
export function getDecomposition(str, xLen, yLen) {
  return {
    x: str.substring(0, xLen),
    y: str.substring(xLen, xLen + yLen),
    z: str.substring(xLen + yLen)
  };
}

/**
 * Validate that a decomposition meets pumping lemma constraints.
 * 
 * @param {number} xLen - Length of x
 * @param {number} yLen - Length of y
 * @param {number} p - Pumping length
 * @returns {{valid: boolean, constraints: {xyLeP: boolean, yPositive: boolean}}}
 */
export function validateDecomposition(xLen, yLen, p) {
  const xyLeP = (xLen + yLen) <= p;
  const yPositive = yLen > 0;

  return {
    valid: xyLeP && yPositive,
    constraints: {
      xyLeP,
      yPositive
    }
  };
}

/**
 * Count the number of valid decompositions for a given string and pumping length.
 */
export function countDecompositions(str, p) {
  return generateAllDecompositions(str, p).length;
}
