/**
 * Language definitions for the Pumping Lemma Visualizer.
 * Each language has a membership test, metadata, and educational context.
 */

const languages = [
  {
    id: 'a_star_b_star',
    name: 'a*b*',
    formal: 'L = { aⁱbʲ | i,j ≥ 0 }',
    description: 'Any number of a\'s followed by any number of b\'s',
    alphabet: ['a', 'b'],
    isRegular: true,
    defaultPumpingLength: 3,
    checkMembership(str) {
      // Must match a*b* — once we see a 'b', no more 'a's allowed
      if (str === '') return true;
      let seenB = false;
      for (const ch of str) {
        if (ch === 'b') seenB = true;
        else if (ch === 'a' && seenB) return false;
        else if (ch !== 'a') return false;
      }
      return true;
    },
    suggestedString(p) {
      return 'a'.repeat(p) + 'b'.repeat(p);
    },
    explanation: 'This language IS regular (matched by regex a*b*). The pumping lemma will be satisfied — pumping any valid decomposition keeps the string in the language. This demonstrates that regular languages pass the pumping test.',
    proofNote: 'Since a*b* is regular, for any valid decomposition w = xyz with |xy| ≤ p, pumping y (which consists only of a\'s from the prefix) still produces a valid a*b* string.'
  },
  {
    id: 'ab_plus',
    name: '(ab)+',
    formal: 'L = { (ab)ⁿ | n ≥ 1 }',
    description: 'One or more repetitions of "ab"',
    alphabet: ['a', 'b'],
    isRegular: true,
    defaultPumpingLength: 4,
    checkMembership(str) {
      if (str.length === 0 || str.length % 2 !== 0) return false;
      for (let i = 0; i < str.length; i += 2) {
        if (str[i] !== 'a' || str[i + 1] !== 'b') return false;
      }
      return true;
    },
    suggestedString(p) {
      const n = Math.max(2, Math.ceil(p / 2));
      return 'ab'.repeat(n);
    },
    explanation: 'This language IS regular (matched by regex (ab)+). With the right decomposition, pumping preserves membership. However, not ALL decompositions work — the pumping lemma only requires that SOME valid decomposition exists.',
    proofNote: 'Since (ab)+ is regular, there exists at least one decomposition where pumping keeps the string in L. Try decompositions where y = "ab" to see this succeed.'
  },
  {
    id: 'a_n_b_n',
    name: 'aⁿbⁿ',
    formal: 'L = { aⁿbⁿ | n ≥ 0 }',
    description: 'Equal number of a\'s followed by equal number of b\'s',
    alphabet: ['a', 'b'],
    isRegular: false,
    defaultPumpingLength: 3,
    checkMembership(str) {
      if (str === '') return true;
      // Count a's then b's — must be equal, and a's must come first
      let i = 0;
      while (i < str.length && str[i] === 'a') i++;
      const aCount = i;
      while (i < str.length && str[i] === 'b') i++;
      return i === str.length && aCount === str.length - aCount;
    },
    suggestedString(p) {
      return 'a'.repeat(p) + 'b'.repeat(p);
    },
    explanation: 'This language is NOT regular. Since |xy| ≤ p, the substring y must consist entirely of a\'s. Pumping y changes the count of a\'s but not b\'s, breaking the aⁿbⁿ balance. This is the classic pumping lemma example.',
    proofNote: 'For w = aᵖbᵖ, any valid decomposition has y = aᵏ (k > 0). Pumping gives a^(p+k(i-1))bᵖ. For i ≠ 1, the counts are unequal → contradiction!'
  },
  {
    id: 'palindrome',
    name: 'Palindromes',
    formal: 'L = { w ∈ {a,b}* | w = wᴿ }',
    description: 'Strings that read the same forwards and backwards',
    alphabet: ['a', 'b'],
    isRegular: false,
    defaultPumpingLength: 3,
    checkMembership(str) {
      return str === str.split('').reverse().join('');
    },
    suggestedString(p) {
      return 'a'.repeat(p) + 'b' + 'a'.repeat(p);
    },
    explanation: 'This language is NOT regular. For the string aᵖbaᵖ, since |xy| ≤ p, y consists only of a\'s from the left side. Pumping y adds a\'s to the left but not the right, destroying the palindrome symmetry.',
    proofNote: 'For w = aᵖbaᵖ, y = aᵏ (in the left block). Pumping gives a^(p+k(i-1))ba^p, which is not a palindrome for i ≠ 1 → contradiction!'
  },
  {
    id: 'ww',
    name: 'ww',
    formal: 'L = { ww | w ∈ {a,b}* }',
    description: 'Strings that are a word concatenated with itself',
    alphabet: ['a', 'b'],
    isRegular: false,
    defaultPumpingLength: 3,
    checkMembership(str) {
      if (str.length % 2 !== 0) return false;
      const half = str.length / 2;
      return str.substring(0, half) === str.substring(half);
    },
    suggestedString(p) {
      const w = 'a'.repeat(p) + 'b';
      return w + w;
    },
    explanation: 'This language is NOT regular. For the string aᵖbaᵖb, since |xy| ≤ p, y consists only of a\'s from the first half. Pumping changes only the first half, breaking the ww duplication property.',
    proofNote: 'For w = aᵖbaᵖb, y = aᵏ adds a\'s to the first half only. The two halves no longer match → contradiction!'
  },
  {
    id: 'a_n_squared',
    name: 'aⁿ²',
    formal: 'L = { aⁿ² | n ≥ 0 }',
    description: 'Strings of a\'s whose length is a perfect square',
    alphabet: ['a'],
    isRegular: false,
    defaultPumpingLength: 4,
    checkMembership(str) {
      if (str === '') return true;
      for (const ch of str) {
        if (ch !== 'a') return false;
      }
      const sqrt = Math.sqrt(str.length);
      return Number.isInteger(sqrt);
    },
    suggestedString(p) {
      // Find smallest perfect square >= p
      const n = Math.ceil(Math.sqrt(p));
      return 'a'.repeat(n * n);
    },
    explanation: 'This language is NOT regular. The gaps between consecutive perfect squares grow: 1, 4, 9, 16, 25... (gaps: 3, 5, 7, 9...). Pumping adds a fixed number of a\'s each time, which cannot always land on a perfect square.',
    proofNote: 'For w = aᵖ², pumping by y = aᵏ gives length p² + k(i-1). For large enough i, this falls between consecutive squares since the gap between n² and (n+1)² = 2n+1 grows but k is fixed.'
  }
];

/**
 * Check if a string only uses characters from the given alphabet
 */
export function validateAlphabet(str, alphabet) {
  return [...str].every(ch => alphabet.includes(ch));
}

/**
 * Get a language definition by ID
 */
export function getLanguageById(id) {
  return languages.find(l => l.id === id);
}

export default languages;
