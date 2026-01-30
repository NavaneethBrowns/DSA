// Huffman Coding Algorithm

class Node {
  constructor(char, freq) {
    this.char = char;
    this.freq = freq;
    this.left = null;
    this.right = null;
  }
}

function buildHuffmanTree(text) {
  // Calculate frequency
  const freqMap = {};
  for (let char of text) {
    freqMap[char] = (freqMap[char] || 0) + 1;
  }

  // Create nodes
  const nodes = Object.entries(freqMap).map(([char, freq]) => new Node(char, freq));

  // Build tree
  while (nodes.length > 1) {
    nodes.sort((a, b) => a.freq - b.freq);

    const left = nodes.shift();
    const right = nodes.shift();

    const parent = new Node(null, left.freq + right.freq);
    parent.left = left;
    parent.right = right;

    nodes.push(parent);
  }

  return nodes[0];
}

function generateCodes(root, code = '', codes = {}) {
  if (!root) return codes;

  if (root.char !== null) {
    codes[root.char] = code || '0';
    return codes;
  }

  generateCodes(root.left, code + '0', codes);
  generateCodes(root.right, code + '1', codes);

  return codes;
}

function huffmanEncode(text) {
  if (!text) return { encoded: '', codes: {} };

  const root = buildHuffmanTree(text);
  const codes = generateCodes(root);

  let encoded = '';
  for (let char of text) {
    encoded += codes[char];
  }

  return { encoded, codes, tree: root };
}

function huffmanDecode(encoded, root) {
  if (!encoded || !root) return '';

  let decoded = '';
  let current = root;

  for (let bit of encoded) {
    current = bit === '0' ? current.left : current.right;

    if (current.char !== null) {
      decoded += current.char;
      current = root;
    }
  }

  return decoded;
}

module.exports = { huffmanEncode, huffmanDecode };
