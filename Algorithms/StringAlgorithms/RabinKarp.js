// Rabin-Karp String Matching Algorithm

function rabinKarp(text, pattern, prime = 101) {
  const d = 256; // Number of characters in alphabet
  const m = pattern.length;
  const n = text.length;
  const result = [];
  let patternHash = 0;
  let textHash = 0;
  let h = 1;

  // Calculate h = d^(m-1) % prime
  for (let i = 0; i < m - 1; i++) {
    h = (h * d) % prime;
  }

  // Calculate hash for pattern and first window
  for (let i = 0; i < m; i++) {
    patternHash = (d * patternHash + pattern.charCodeAt(i)) % prime;
    textHash = (d * textHash + text.charCodeAt(i)) % prime;
  }

  // Slide the pattern over text
  for (let i = 0; i <= n - m; i++) {
    if (patternHash === textHash) {
      let match = true;
      for (let j = 0; j < m; j++) {
        if (text[i + j] !== pattern[j]) {
          match = false;
          break;
        }
      }
      if (match) {
        result.push(i);
      }
    }

    // Calculate hash for next window
    if (i < n - m) {
      textHash = (d * (textHash - text.charCodeAt(i) * h) + text.charCodeAt(i + m)) % prime;
      if (textHash < 0) {
        textHash += prime;
      }
    }
  }

  return result;
}

module.exports = rabinKarp;
