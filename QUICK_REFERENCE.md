# DSA Quick Reference Guide

## 🔥 Most Important Algorithms

### Must Know (Interview Essentials)
1. **Binary Search** - O(log n), foundation for many optimizations
2. **Quick Sort** - O(n log n), most practical sorting
3. **Merge Sort** - O(n log n), stable and predictable
4. **Hash Table Lookup** - O(1), fundamental technique
5. **BFS/DFS** - O(V+E), core graph traversal
6. **Dijkstra** - O((V+E)log V), shortest path
7. **Binary Search Tree** - O(log n), sorted structure
8. **Knapsack (DP)** - O(n*W), optimization pattern

### Should Know (Problem Solving)
9. **Fibonacci (DP)** - O(n), DP introduction
10. **Edit Distance** - O(m*n), string matching
11. **Topological Sort** - O(V+E), DAG ordering
12. **Heap Operations** - O(log n), priority queue
13. **Two Pointers** - O(n), optimization technique
14. **Sliding Window** - O(n), substring problems
15. **Union-Find** - O(α(n)), connected components

---

## 🎯 Algorithm Selection Guide

### Problem: Sort an array
```
If already sorted or nearly sorted:     → Insertion Sort O(n)
If small array:                         → Insertion Sort O(n²)
If need stable sort:                    → Merge Sort O(n log n)
If limited memory:                      → Quick Sort O(n log n)
If guaranteed O(n log n) required:      → Merge Sort O(n log n)
Default choice:                         → Quick Sort O(n log n)
```

### Problem: Search in array
```
If unsorted:                            → Linear Search O(n)
If sorted, random access:               → Binary Search O(log n)
If unsorted, many searches:             → Hash Table + Sort
If need range queries:                  → BST O(log n)
```

### Problem: Find shortest path
```
If unweighted graph:                    → BFS O(V+E)
If weighted, non-negative:              → Dijkstra O((V+E)log V)
If weighted, with negatives:            → Bellman-Ford O(V*E)
If need all pairs:                      → Floyd-Warshall O(V³)
```

### Problem: Optimize with constraints
```
If weight constraint:                   → Knapsack (0/1) O(n*W)
If weight no limit (pick fractions):    → Fractional Knapsack O(n log n)
If coins/change:                        → Coin Change O(n*amount)
If activity scheduling:                 → Activity Selection O(n log n)
```

### Problem: Match pattern in string
```
If single pattern:                      → KMP O(n+m)
If multiple patterns:                   → Rabin-Karp O(n+m) avg
If Regex/complex matching:              → DP O(m*n)
```

---

## 📊 Complexity Cheat Sheet

### Common Time Complexities (fast to slow)
```
O(1)      - Constant          - Hash table lookup
O(log n)  - Logarithmic       - Binary search
O(√n)     - Square root       - Jump search
O(n)      - Linear            - Linear search, simple loop
O(n log n)- Linearithmic      - Good sorting, merge sort
O(n²)     - Quadratic         - Nested loops, simple sorts
O(n³)     - Cubic             - Triple nested loops
O(2ⁿ)     - Exponential       - Subset generation
O(n!)     - Factorial         - Permutations
```

### Space Complexity (low to high)
```
O(1)      - Constant          - No extra space
O(log n)  - Logarithmic       - Recursion depth
O(n)      - Linear            - Array storage
O(n²)     - Quadratic         - 2D array
```

---

## 🔧 Common Techniques

### Two Pointers
```javascript
let left = 0, right = arr.length - 1;
while (left < right) {
  if (condition(arr[left], arr[right])) {
    // Process
    left++;
  } else {
    right--;
  }
}
```
**Use for**: Sorted array problems, palindromes, pairs

### Sliding Window
```javascript
let windowSize = k;
for (let i = 0; i <= arr.length - windowSize; i++) {
  // Process window from i to i + windowSize - 1
}
```
**Use for**: Subarray/substring problems, max/min in window

### Prefix Sum
```javascript
const prefix = [0];
for (let i = 0; i < arr.length; i++) {
  prefix[i + 1] = prefix[i] + arr[i];
}
// Range sum [l, r] = prefix[r+1] - prefix[l]
```
**Use for**: Range sum queries, cumulative operations

### Memoization (Top-Down DP)
```javascript
function solve(n, memo = {}) {
  if (n in memo) return memo[n];
  if (base_case) return result;
  
  memo[n] = solve_logic(n);
  return memo[n];
}
```
**Use for**: Recursive solutions with overlapping subproblems

### Tabulation (Bottom-Up DP)
```javascript
const dp = [base_cases];
for (let i = 1; i <= n; i++) {
  dp[i] = compute_from(dp[i-1], dp[i-2], ...);
}
return dp[n];
```
**Use for**: Iterative DP solutions, space optimization

---

## 🧩 Data Structure Selection

| Problem | Best DS | Why |
|---------|---------|-----|
| Fast lookup | Hash Table | O(1) average |
| Ordered data | BST | O(log n) operations |
| Top/bottom element | Heap | O(log n) operations |
| Sequential access | Queue/Stack | O(1) operations |
| Custom order | Heap | Priority queue |
| Word searching | Trie | O(word length) |
| Graph operations | Adjacency List | O(V+E) |
| Range queries | Segment Tree | O(log n) |
| Connectivity | Union-Find | O(α(n)) |

---

## 🎓 Problem Patterns

### Dynamic Programming Pattern
1. **Can problem be divided into subproblems?** → DP possible
2. **Do subproblems overlap?** → Memoization helps
3. **Optimal substructure exists?** → DP optimal solution

**Classic DP Problems:**
- Fibonacci, LCS, Edit Distance, Knapsack, Coin Change, LIS

### Greedy Pattern
1. **Can make locally optimal choice?**
2. **Does it lead to global optimal?**
3. **Can prove greedy choice property?**

**Classic Greedy Problems:**
- Activity Selection, Huffman Coding, Fractional Knapsack, Job Sequencing

### Graph Pattern
1. **Is it connectivity problem?** → Union-Find, BFS/DFS
2. **Is it shortest path?** → Dijkstra, Bellman-Ford, Floyd-Warshall
3. **Is it spanning tree?** → Prim's, Kruskal's
4. **Is it ordering problem?** → Topological Sort

---

## 🐛 Common Mistakes

### Time Complexity Analysis
❌ **Wrong**: Saying O(n) when it's O(n²)
✅ **Right**: Count each operation, nested loops multiply

### Off-by-One Errors
❌ **Wrong**: `while (left < right)` then accessing both
✅ **Right**: `while (left <= right)` or handle last element separately

### Not Handling Edge Cases
❌ **Wrong**: Assuming array not empty, no duplicates
✅ **Right**: Handle empty, single element, duplicates

### Incorrect Greedy Choice
❌ **Wrong**: Greedy choice doesn't lead to optimal solution
✅ **Right**: Prove greedy choice property before using

### Space Complexity Confusion
❌ **Wrong**: Not counting recursion stack, temporary arrays
✅ **Right**: Include all extra space (including stack)

### Integer Overflow
❌ **Wrong**: `mid = (left + right) / 2` overflows
✅ **Right**: `mid = left + Math.floor((right - left) / 2)`

---

## 📋 Interview Preparation Checklist

### Must Practice
- [ ] 2-3 easy sorting problems
- [ ] 2-3 binary search variants
- [ ] 2-3 linked list problems
- [ ] 2-3 tree/BST problems
- [ ] 2-3 graph problems (BFS/DFS)
- [ ] 2-3 DP problems
- [ ] 2-3 greedy problems
- [ ] 2-3 string problems

### Must Know by Heart
- [ ] Time/space complexity of major algorithms
- [ ] When to use which data structure
- [ ] How to analyze recursive complexity
- [ ] Common optimization techniques
- [ ] Tradeoffs between algorithms

### Practice Pattern
1. **Read** problem carefully
2. **Think** about approach (brute force → optimized)
3. **Code** clean, readable solution
4. **Test** with examples and edge cases
5. **Optimize** if possible
6. **Explain** time and space complexity

---

## 🎯 Quick Problem Mapping

**"Find minimum/maximum"** → Greedy, DP, or Heap
**"Find all combinations"** → Backtracking, DP
**"Find shortest/longest"** → BFS, Dijkstra, DP
**"Count ways"** → DP (combinations), Math
**"Is it possible?"** → Graph (BFS/DFS), DP
**"Optimize resources"** → Greedy, DP (Knapsack)
**"Ordering/dependency"** → Topological Sort
**"Pattern matching"** → KMP, Rabin-Karp
**"Two arrays/strings"** → Two pointers, Hash map
**"Subarray/substring"** → Sliding window, Prefix sum

---

## 💾 Memory Optimization Tricks

| Original | Optimized | Space Saved |
|----------|-----------|-------------|
| 2D DP array | 1D DP array | From O(n²) to O(n) |
| Full adjacency matrix | Adjacency list | From O(V²) to O(V+E) |
| Store all permutations | Generate on demand | Exponential reduction |
| Recursive with memo | Iterative DP | Same, but cleaner |
| Build entire graph | Process on-fly | Only relevant parts |

---

## 📚 Template Code Snippets

### Binary Search Template
```javascript
function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}
```

### DFS Template
```javascript
function dfs(graph, start, visited = new Set()) {
  visited.add(start);
  for (let neighbor of graph.get(start)) {
    if (!visited.has(neighbor)) {
      dfs(graph, neighbor, visited);
    }
  }
}
```

### BFS Template
```javascript
function bfs(graph, start) {
  const visited = new Set([start]);
  const queue = [start];
  while (queue.length > 0) {
    const node = queue.shift();
    for (let neighbor of graph.get(node)) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
}
```

### DP Template
```javascript
function dp(n) {
  const dp = [baseCase1, baseCase2];
  for (let i = 2; i <= n; i++) {
    dp[i] = compute(dp[i-1], dp[i-2], ...);
  }
  return dp[n];
}
```

---

## 🌟 Pro Tips

1. **Always verify with examples** before submitting
2. **Write test cases** for edge cases first
3. **Explain approach** before coding
4. **Start with O(n²)** then optimize
5. **Use meaningful variable names** for clarity
6. **Comment complex logic** for readability
7. **Check off-by-one errors** carefully
8. **Use language features** wisely (avoid premature optimization)

---

**Master these concepts and you'll be prepared for 90% of DSA interview questions!**

