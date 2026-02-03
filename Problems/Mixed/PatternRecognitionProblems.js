/**
 * ============================================================================
 * MIXED PROBLEMS - TOPIC UNKNOWN
 * ============================================================================
 * 
 * 🎯 PURPOSE: Develop pattern recognition skills
 * 
 * These problems DON'T tell you which data structure or algorithm to use.
 * Your job is to:
 * 1. Read the problem carefully
 * 2. Identify patterns and constraints
 * 3. Choose the appropriate approach
 * 4. Implement the solution
 * 
 * 🔍 PATTERN RECOGNITION CHECKLIST:
 * - Sorted array? → Binary search
 * - Find max/min? → Heap, DP, or greedy
 * - Count something? → HashMap or DP
 * - Shortest path? → BFS or Dijkstra
 * - All paths? → DFS or backtracking
 * - Substring/subarray? → Sliding window or DP
 * - Parentheses/brackets? → Stack
 * - Level-by-level? → BFS
 * - Can't take adjacent? → DP
 * - Cycle detection? → Floyd's or DFS
 * - Connect components? → Union-Find or DFS
 * - Top K elements? → Heap
 * - Intervals? → Sort then merge/count
 * 
 * DON'T LOOK AT SOLUTION IMMEDIATELY!
 * Try for 20-30 minutes first. Use hints if stuck.
 */

// ============================================================================
// PROBLEM 1: Container With Most Water
// ============================================================================
/**
 * Given array of heights, find two lines that form container with most water.
 * 
 * Input: [1,8,6,2,5,4,8,3,7]
 * Output: 49  (between index 1 and 8)
 * 
 * ❓ HINT 1: Brute force is O(n²). Can you do better?
 * ❓ HINT 2: What if you start with widest container?
 * ❓ HINT 3: How do you decide which pointer to move?
 * 
 * 🤔 SOLUTION APPROACH:
 * - Pattern: "Find maximum" with two elements
 * - Two pointers from both ends
 * - Move pointer pointing to shorter height (bottleneck)
 * - Area = width * min(height)
 */

function maxArea(height) {
    let left = 0, right = height.length - 1;
    let maxWater = 0;
    
    while (left < right) {
        let width = right - left;
        let h = Math.min(height[left], height[right]);
        maxWater = Math.max(maxWater, width * h);
        
        // Move pointer with shorter height
        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }
    
    return maxWater;
}
// Time: O(n), Space: O(1)
// TECHNIQUE: Two Pointers

// ============================================================================
// PROBLEM 2: Product of Array Except Self
// ============================================================================
/**
 * Return array where output[i] = product of all elements except nums[i].
 * Can't use division. Must be O(n).
 * 
 * Input: [1,2,3,4]
 * Output: [24,12,8,6]
 * 
 * ❓ HINT 1: What if you knew product of all elements to the left?
 * ❓ HINT 2: And product of all elements to the right?
 * ❓ HINT 3: Can you compute these in two passes?
 * 
 * 🤔 SOLUTION APPROACH:
 * - Pattern: Need value from left and right of each element
 * - Left pass: Accumulate product from left
 * - Right pass: Accumulate product from right
 * - Combine both
 */

function productExceptSelf(nums) {
    const n = nums.length;
    const result = new Array(n);
    
    // Left products
    result[0] = 1;
    for (let i = 1; i < n; i++) {
        result[i] = result[i-1] * nums[i-1];
    }
    
    // Right products (combine with left)
    let rightProduct = 1;
    for (let i = n - 1; i >= 0; i--) {
        result[i] *= rightProduct;
        rightProduct *= nums[i];
    }
    
    return result;
}
// Time: O(n), Space: O(1) ignoring output
// TECHNIQUE: Prefix/Suffix product

// ============================================================================
// PROBLEM 3: Longest Consecutive Sequence
// ============================================================================
/**
 * Find length of longest consecutive sequence in unsorted array.
 * Must be O(n).
 * 
 * Input: [100, 4, 200, 1, 3, 2]
 * Output: 4  ([1,2,3,4])
 * 
 * ❓ HINT 1: Sorting works but is O(n log n)
 * ❓ HINT 2: What if you could check if number exists in O(1)?
 * ❓ HINT 3: How do you know where a sequence starts?
 * 
 * 🤔 SOLUTION APPROACH:
 * - Pattern: "Consecutive" + "unsorted" + "O(n)" = Use Set
 * - Put all numbers in Set for O(1) lookup
 * - For each number, check if it's start of sequence (no num-1)
 * - If start, count consecutive numbers
 */

function longestConsecutive(nums) {
    const numSet = new Set(nums);
    let maxLen = 0;
    
    for (let num of numSet) {
        // Only start counting if it's the beginning of a sequence
        if (!numSet.has(num - 1)) {
            let currentNum = num;
            let currentLen = 1;
            
            while (numSet.has(currentNum + 1)) {
                currentNum++;
                currentLen++;
            }
            
            maxLen = Math.max(maxLen, currentLen);
        }
    }
    
    return maxLen;
}
// Time: O(n), Space: O(n)
// TECHNIQUE: HashSet for O(1) lookup

// ============================================================================
// PROBLEM 4: Trapping Rain Water
// ============================================================================
/**
 * Calculate how much rain water can be trapped between bars.
 * 
 * Input: [0,1,0,2,1,0,1,3,2,1,2,1]
 * Output: 6
 * 
 * ❓ HINT 1: Water above each bar = min(max_left, max_right) - height[i]
 * ❓ HINT 2: Can you compute max_left and max_right efficiently?
 * ❓ HINT 3: Can you do it in one pass with two pointers?
 * 
 * 🤔 SOLUTION APPROACH:
 * - Pattern: Need information from both sides
 * - Two pointers from both ends
 * - Track max height seen from each side
 * - Water trapped depends on smaller of two maxes
 */

function trap(height) {
    if (height.length === 0) return 0;
    
    let left = 0, right = height.length - 1;
    let leftMax = 0, rightMax = 0;
    let water = 0;
    
    while (left < right) {
        if (height[left] < height[right]) {
            if (height[left] >= leftMax) {
                leftMax = height[left];
            } else {
                water += leftMax - height[left];
            }
            left++;
        } else {
            if (height[right] >= rightMax) {
                rightMax = height[right];
            } else {
                water += rightMax - height[right];
            }
            right--;
        }
    }
    
    return water;
}
// Time: O(n), Space: O(1)
// TECHNIQUE: Two Pointers with max tracking

// ============================================================================
// PROBLEM 5: LRU Cache
// ============================================================================
/**
 * Implement Least Recently Used cache with get and put in O(1).
 * 
 * ❓ HINT 1: Need O(1) access - HashMap?
 * ❓ HINT 2: Need to track order - LinkedList?
 * ❓ HINT 3: Combine both!
 * 
 * 🤔 SOLUTION APPROACH:
 * - Pattern: "O(1) access" + "maintain order" = HashMap + Doubly LinkedList
 * - HashMap: key -> node
 * - DLL: Maintains recency order (head = most recent)
 * - Get: Move to head
 * - Put: Add to head, remove tail if over capacity
 */

class LRUNode {
    constructor(key, value) {
        this.key = key;
        this.value = value;
        this.prev = null;
        this.next = null;
    }
}

class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.cache = new Map();
        this.head = new LRUNode(0, 0);  // Dummy
        this.tail = new LRUNode(0, 0);  // Dummy
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }
    
    remove(node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }
    
    addToHead(node) {
        node.next = this.head.next;
        node.prev = this.head;
        this.head.next.prev = node;
        this.head.next = node;
    }
    
    get(key) {
        if (!this.cache.has(key)) return -1;
        
        let node = this.cache.get(key);
        this.remove(node);
        this.addToHead(node);
        return node.value;
    }
    
    put(key, value) {
        if (this.cache.has(key)) {
            this.remove(this.cache.get(key));
        }
        
        let newNode = new LRUNode(key, value);
        this.addToHead(newNode);
        this.cache.set(key, newNode);
        
        if (this.cache.size > this.capacity) {
            let lru = this.tail.prev;
            this.remove(lru);
            this.cache.delete(lru.key);
        }
    }
}
// All operations: O(1)
// TECHNIQUE: HashMap + Doubly Linked List

// ============================================================================
// PROBLEM 6: Find All Anagrams
// ============================================================================
/**
 * Find all start indices of p's anagrams in s.
 * 
 * Input: s = "cbaebabacd", p = "abc"
 * Output: [0, 6]
 * 
 * ❓ HINT 1: Need to check substrings of length p
 * ❓ HINT 2: Anagram = same character counts
 * ❓ HINT 3: Can you slide a window and update counts efficiently?
 * 
 * 🤔 SOLUTION APPROACH:
 * - Pattern: "Find all substrings" matching condition = Sliding window
 * - Window size = p.length
 * - Track character frequencies
 * - Slide window, update counts
 */

function findAnagrams(s, p) {
    if (s.length < p.length) return [];
    
    const result = [];
    const pCount = new Array(26).fill(0);
    const sCount = new Array(26).fill(0);
    
    // Count characters in p
    for (let char of p) {
        pCount[char.charCodeAt(0) - 97]++;
    }
    
    // Sliding window
    for (let i = 0; i < s.length; i++) {
        sCount[s.charCodeAt(i) - 97]++;
        
        // Remove leftmost char of window
        if (i >= p.length) {
            sCount[s.charCodeAt(i - p.length) - 97]--;
        }
        
        // Check if counts match
        if (i >= p.length - 1 && arraysEqual(pCount, sCount)) {
            result.push(i - p.length + 1);
        }
    }
    
    return result;
}

function arraysEqual(a, b) {
    for (let i = 0; i < 26; i++) {
        if (a[i] !== b[i]) return false;
    }
    return true;
}
// Time: O(n), Space: O(1)
// TECHNIQUE: Sliding window with frequency count

// ============================================================================
// PROBLEM 7: Subarray Sum Equals K
// ============================================================================
/**
 * Count number of continuous subarrays whose sum equals k.
 * 
 * Input: nums = [1,1,1], k = 2
 * Output: 2
 * 
 * ❓ HINT 1: Brute force is O(n²). Can you do O(n)?
 * ❓ HINT 2: If you know prefix sum, can you find subarray with sum k?
 * ❓ HINT 3: prefixSum[j] - prefixSum[i] = k means sum from i+1 to j is k
 * 
 * 🤔 SOLUTION APPROACH:
 * - Pattern: "Subarray sum" = Prefix sum + HashMap
 * - Track prefix sums and their frequencies
 * - For each position, check if (currentSum - k) exists
 * - If yes, those are starting points for subarrays ending here with sum k
 */

function subarraySum(nums, k) {
    const prefixSums = new Map();
    prefixSums.set(0, 1);  // Base case: empty prefix
    
    let currentSum = 0;
    let count = 0;
    
    for (let num of nums) {
        currentSum += num;
        
        // Check if (currentSum - k) exists
        if (prefixSums.has(currentSum - k)) {
            count += prefixSums.get(currentSum - k);
        }
        
        // Add current sum to map
        prefixSums.set(currentSum, (prefixSums.get(currentSum) || 0) + 1);
    }
    
    return count;
}
// Time: O(n), Space: O(n)
// TECHNIQUE: Prefix sum with HashMap

// ============================================================================
// PROBLEM 8: Task Scheduler
// ============================================================================
/**
 * Schedule tasks with cooling interval n. Same task needs n intervals between.
 * Find minimum intervals required.
 * 
 * Input: tasks = ["A","A","A","B","B","B"], n = 2
 * Output: 8  (A -> B -> idle -> A -> B -> idle -> A -> B)
 * 
 * ❓ HINT 1: Which task should you schedule first?
 * ❓ HINT 2: Most frequent task dictates minimum time
 * ❓ HINT 3: Math formula based on most frequent task
 * 
 * 🤔 SOLUTION APPROACH:
 * - Pattern: "Scheduling with constraints" = Greedy or formula
 * - Most frequent task creates "frames"
 * - Fill idle slots with other tasks
 * - Formula: max(tasks.length, (maxFreq-1)*(n+1) + #tasksWithMaxFreq)
 */

function leastInterval(tasks, n) {
    const freq = new Array(26).fill(0);
    
    for (let task of tasks) {
        freq[task.charCodeAt(0) - 65]++;
    }
    
    freq.sort((a, b) => b - a);
    let maxFreq = freq[0];
    let idleSlots = (maxFreq - 1) * n;
    
    for (let i = 1; i < 26; i++) {
        idleSlots -= Math.min(freq[i], maxFreq - 1);
    }
    
    idleSlots = Math.max(0, idleSlots);
    return tasks.length + idleSlots;
}
// Time: O(n), Space: O(1)
// TECHNIQUE: Greedy with math

// ============================================================================
// PROBLEM 9: Design Add and Search Words Data Structure
// ============================================================================
/**
 * Support addWord(word) and search(word) where word can have dots '.' matching any letter.
 * 
 * ❓ HINT 1: What data structure is good for prefix matching?
 * ❓ HINT 2: Trie (prefix tree)
 * ❓ HINT 3: For dots, need to try all branches
 * 
 * 🤔 SOLUTION APPROACH:
 * - Pattern: "Prefix/pattern matching" = Trie
 * - Build trie for addWord
 * - For search with dots, use DFS/backtracking
 */

class TrieNode {
    constructor() {
        this.children = {};
        this.isEnd = false;
    }
}

class WordDictionary {
    constructor() {
        this.root = new TrieNode();
    }
    
    addWord(word) {
        let node = this.root;
        for (let char of word) {
            if (!node.children[char]) {
                node.children[char] = new TrieNode();
            }
            node = node.children[char];
        }
        node.isEnd = true;
    }
    
    search(word) {
        function dfs(node, i) {
            if (i === word.length) {
                return node.isEnd;
            }
            
            if (word[i] === '.') {
                // Try all children
                for (let child of Object.values(node.children)) {
                    if (dfs(child, i + 1)) return true;
                }
                return false;
            } else {
                if (!node.children[word[i]]) return false;
                return dfs(node.children[word[i]], i + 1);
            }
        }
        
        return dfs(this.root, 0);
    }
}
// addWord: O(L), search: O(26^L) worst case with dots
// TECHNIQUE: Trie + DFS

// ============================================================================
// PROBLEM 10: Alien Dictionary
// ============================================================================
/**
 * Given sorted list of words in alien language, derive order of letters.
 * 
 * Input: ["wrt","wrf","er","ett","rftt"]
 * Output: "wertf"
 * 
 * ❓ HINT 1: How can you determine order of two letters?
 * ❓ HINT 2: Build graph where edge a->b means a comes before b
 * ❓ HINT 3: What kind of ordering do you need?
 * 
 * 🤔 SOLUTION APPROACH:
 * - Pattern: "Derive order" = Topological sort
 * - Compare adjacent words to find letter order
 * - Build directed graph
 * - Topological sort gives letter order
 */

function alienOrder(words) {
    const graph = new Map();
    const indegree = new Map();
    
    // Initialize all characters
    for (let word of words) {
        for (let char of word) {
            if (!graph.has(char)) {
                graph.set(char, []);
                indegree.set(char, 0);
            }
        }
    }
    
    // Build graph by comparing adjacent words
    for (let i = 0; i < words.length - 1; i++) {
        let word1 = words[i];
        let word2 = words[i + 1];
        let minLen = Math.min(word1.length, word2.length);
        
        // Check invalid case
        if (word1.length > word2.length && word1.startsWith(word2)) {
            return "";
        }
        
        // Find first different character
        for (let j = 0; j < minLen; j++) {
            if (word1[j] !== word2[j]) {
                graph.get(word1[j]).push(word2[j]);
                indegree.set(word2[j], indegree.get(word2[j]) + 1);
                break;
            }
        }
    }
    
    // Topological sort (Kahn's algorithm)
    const queue = [];
    for (let [char, deg] of indegree) {
        if (deg === 0) {
            queue.push(char);
        }
    }
    
    let result = "";
    
    while (queue.length > 0) {
        let char = queue.shift();
        result += char;
        
        for (let next of graph.get(char)) {
            indegree.set(next, indegree.get(next) - 1);
            if (indegree.get(next) === 0) {
                queue.push(next);
            }
        }
    }
    
    return result.length === indegree.size ? result : "";
}
// Time: O(C) where C is total characters, Space: O(1) at most 26 letters
// TECHNIQUE: Graph + Topological Sort

// ============================================================================
// KEY TAKEAWAYS FOR PATTERN RECOGNITION
// ============================================================================
/**
 * 1. TWO POINTERS: Use when you need info from both ends or opposite directions
 *    - Examples: Container with water, trapping rain water, palindrome check
 * 
 * 2. SLIDING WINDOW: Fixed or variable size window moving through array/string
 *    - Examples: Longest substring, find anagrams, subarray problems
 * 
 * 3. HASHMAP: O(1) lookup, counting, or tracking seen elements
 *    - Examples: Two sum, anagrams, longest consecutive sequence
 * 
 * 4. PREFIX SUM: Subarray sum problems
 *    - Examples: Subarray sum equals k, range sum queries
 * 
 * 5. HEAP: Top K, merge K, or tracking min/max dynamically
 *    - Examples: Kth largest, merge K lists, median from stream
 * 
 * 6. TRIE: Prefix matching, word searches, autocomplete
 *    - Examples: Word search, prefix matching, dictionary
 * 
 * 7. TOPOLOGICAL SORT: Ordering with dependencies
 *    - Examples: Course schedule, alien dictionary, task scheduling
 * 
 * 8. GREEDY: Make locally optimal choice at each step
 *    - Examples: Jump game, intervals, scheduling
 * 
 * 9. DP: Overlapping subproblems + optimal substructure
 *    - Examples: Longest subsequence, max sum, ways to do something
 * 
 * 10. GRAPH TRAVERSAL: Connected components, paths, cycles
 *     - Examples: Islands, clone graph, word ladder
 */

module.exports = {
    maxArea,
    productExceptSelf,
    longestConsecutive,
    trap,
    LRUCache,
    findAnagrams,
    subarraySum,
    leastInterval,
    WordDictionary,
    alienOrder
};
