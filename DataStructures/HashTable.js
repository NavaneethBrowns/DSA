/**
 * HASH TABLE DATA STRUCTURE (Hash Map)
 * 
 * THEORY:
 * Uses hash function to map keys to values for O(1) average lookup.
 * 
 * COMPONENTS:
 * - Hash Function: Converts key to array index
 * - Collision Handling: Chaining or Open Addressing
 * - Load Factor: Ratio of entries to table size (triggers resize)
 * 
 * TIME COMPLEXITIES (Average):
 * - Search: O(1)
 * - Insertion: O(1)
 * - Deletion: O(1)
 * - WORST CASE: O(n) if many collisions
 * 
 * SPACE COMPLEXITY: O(n)
 * 
 * USE CASES:
 * 1. Caching (Redis, Memcached)
 * 2. Database Indexing (Primary key lookup)
 * 3. Symbol Tables (Compiler/Interpreter)
 * 4. Implementing Sets (Unique elements)
 * 5. Counting Frequencies (Word count, char frequency)
 * 6. Two Sum Problem (Finding pairs)
 * 7. Anagram Detection (Character mapping)
 * 8. Duplicate Detection (Finding duplicates quickly)
 * 9. Memoization (Dynamic programming)
 * 10. URL Shortener (Mapping long URLs to short codes)
 * 11. LRU Cache Implementation
 * 12. Dictionary/Spell checker
 * 13. Phone book (Name to number)
 * 14. IP routing table
 * 
 * COLLISION RESOLUTION METHODS:
 * - Chaining: Each bucket is a linked list
 * - Linear Probing: Find next empty slot
 * - Quadratic Probing: Quadratic jumps
 * - Double Hashing: Second hash function
 * 
 * ADVANTAGES:
 * - Very fast average access: O(1)
 * - Efficient for lookups and insertions
 * - Good for counting and frequency problems
 * 
 * DISADVANTAGES:
 * - Worst case O(n) with bad hash function
 * - Hash collisions need handling
 * - Not ordered (unlike BST)
 * - Extra space for hash table
 * 
 * GOOD HASH FUNCTION PROPERTIES:
 * - Uniform distribution
 * - Fast computation
 * - Minimal collisions
 * - Deterministic
 */

class HashTable {
  constructor(size = 50) {
    this.table = new Array(size);
    this.size = size;
  }

  // Hash function
  _hash(key) {
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash += key.charCodeAt(i);
    }
    return hash % this.size;
  }

  // Set key-value pair
  set(key, value) {
    const index = this._hash(key);

    if (!this.table[index]) {
      this.table[index] = [];
    }

    for (let i = 0; i < this.table[index].length; i++) {
      if (this.table[index][i][0] === key) {
        this.table[index][i][1] = value;
        return;
      }
    }

    this.table[index].push([key, value]);
  }

  // Get value by key
  get(key) {
    const index = this._hash(key);

    if (this.table[index]) {
      for (let i = 0; i < this.table[index].length; i++) {
        if (this.table[index][i][0] === key) {
          return this.table[index][i][1];
        }
      }
    }

    return undefined;
  }

  // Remove key-value pair
  remove(key) {
    const index = this._hash(key);

    if (this.table[index]) {
      for (let i = 0; i < this.table[index].length; i++) {
        if (this.table[index][i][0] === key) {
          this.table[index].splice(i, 1);
          return true;
        }
      }
    }

    return false;
  }

  // Check if key exists
  has(key) {
    const index = this._hash(key);

    if (this.table[index]) {
      for (let i = 0; i < this.table[index].length; i++) {
        if (this.table[index][i][0] === key) {
          return true;
        }
      }
    }

    return false;
  }

  // Get all keys
  keys() {
    const keys = [];

    for (let i = 0; i < this.table.length; i++) {
      if (this.table[i]) {
        for (let j = 0; j < this.table[i].length; j++) {
          keys.push(this.table[i][j][0]);
        }
      }
    }

    return keys;
  }

  // Get all values
  values() {
    const values = [];

    for (let i = 0; i < this.table.length; i++) {
      if (this.table[i]) {
        for (let j = 0; j < this.table[i].length; j++) {
          values.push(this.table[i][j][1]);
        }
      }
    }

    return values;
  }

  // Display the hash table
  display() {
    console.log('Hash Table:');
    for (let i = 0; i < this.table.length; i++) {
      if (this.table[i]) {
        console.log(`Index ${i}:`, this.table[i]);
      }
    }
  }

  // Clear the hash table
  clear() {
    this.table = new Array(this.size);
  }
}

module.exports = HashTable;
