# Algorithm & Data Structure Comparison & Decision Guide

## 🔄 Sorting Algorithms Comparison

### Visual Comparison

```
BUBBLE SORT vs INSERTION SORT vs SELECTION SORT (All O(n²))
- Bubble: Simple but slow, stable
- Insertion: Good for nearly sorted, adaptive
- Selection: Minimizes writes, not stable

MERGE SORT vs QUICK SORT (Both O(n log n) avg)
- Merge: Stable, predictable, needs space
- Quick: Fast, in-place, best average case

HEAP SORT (O(n log n) guaranteed)
- Guaranteed O(n log n), in-place, not stable

COUNTING SORT vs RADIX SORT (Special algorithms)
- Counting: O(n+k) for range [0,k]
- Radix: O(d*(n+k)) for d-digit numbers
```

### Decision Tree for Sorting

```
START: Need to sort an array?
│
├─ Is array small (< 10 elements)?
│  └─ YES → Insertion Sort (O(n²), simple, good for small)
│
├─ Is array nearly sorted?
│  └─ YES → Insertion Sort (O(n) best case)
│
├─ Do you need guaranteed O(n log n)?
│  └─ YES → Merge Sort (stable, predictable)
│
├─ Is memory limited?
│  └─ YES → Quick Sort (O(log n) space)
│
├─ Is stability required?
│  └─ YES → Merge Sort or Counting Sort
│
├─ Are all elements in range [0, k]?
│  └─ YES → Counting Sort (O(n+k))
│
└─ DEFAULT → Quick Sort (fastest average)
```

---

## 🔍 Searching Algorithms Comparison

### Time Complexity vs Conditions

| Algorithm | Time | Space | Requirement |
|-----------|------|-------|------------|
| Linear | O(n) | O(1) | None |
| Binary | O(log n) | O(1) | Sorted array |
| Jump | O(√n) | O(1) | Sorted array |
| Interpolation | O(log log n)* | O(1) | Sorted + Uniform distribution |

*Best case, average case

### Decision Tree for Searching

```
START: Need to find element in array?
│
├─ Is array sorted?
│  ├─ NO → Linear Search (O(n))
│  │
│  └─ YES → Sorted search options:
│     │
│     ├─ Can use random access?
│     │  ├─ NO → Linear Search (like linked list)
│     │  │
│     │  └─ YES → Binary Search (O(log n))
│     │     │
│     │     ├─ Is data uniformly distributed?
│     │     │  ├─ YES → Interpolation Search (O(log log n))
│     │     │  │
│     │     │  └─ NO → Binary Search still better
│     │     │
│     │     └─ Need multiple searches?
│     │        ├─ YES → Hash table after sort
│     │        └─ NO → Binary Search
│
└─ Will do many searches?
   ├─ YES → Hash Table (O(1) after O(n) setup)
   └─ NO → Depends on array properties
```

---

## 📊 Data Structure Comparison

### When to Use Which?

```
Need fast lookup (by key)?
├─ YES, mostly read → Hash Table
├─ YES, need range queries → BST
└─ NO → Depends on next criteria

Need LIFO (stack) behavior?
├─ YES → Stack
└─ NO → Continue

Need FIFO (queue) behavior?
├─ YES → Queue
└─ NO → Continue

Need top K elements?
├─ YES → Heap
└─ NO → Continue

Need sorted iteration?
├─ YES → BST
└─ NO → Continue

Need dynamic insertion/deletion?
├─ YES → Linked List or BST
└─ NO → Array might be fine

Need graph connections?
├─ YES → Graph (Adjacency List)
└─ NO → Done, choose above
```

### Operation Time Comparison

```
ACCESS:
  Array: O(1) ✓✓✓
  Others: O(n) or O(log n)

SEARCH:
  Hash Table: O(1) avg ✓✓✓
  BST: O(log n) ✓✓
  Array: O(n)

INSERT/DELETE:
  Linked List: O(1)* ✓✓✓ (*if position known)
  Hash Table: O(1) avg ✓✓✓
  BST: O(log n) ✓✓
  Array: O(n)

MEMORY:
  Array: O(n) ✓✓✓
  Hash Table: O(n) ✓✓✓
  BST: O(n) ✓✓✓
  Heap: O(n) ✓✓✓
```

---

## 🌳 Graph Algorithms Decision Guide

### Traversal

```
Need to explore graph?
│
├─ Want all vertices reachable from source?
│  ├─ Use DFS or BFS (both O(V+E))
│  │
│  ├─ DFS:
│  │  - Uses stack (recursion or explicit)
│  │  - Good for: Cycle detection, topological sort
│  │
│  └─ BFS:
│     - Uses queue
│     - Good for: Shortest path (unweighted), level analysis
│
└─ Properties:
   - DFS: Memory efficient (if recursion available)
   - BFS: Better for distributed systems, parallel processing
```

### Shortest Path

```
Need shortest path?
│
├─ Is graph unweighted?
│  └─ YES → BFS O(V+E) ✓ Best
│
├─ Has negative edge weights?
│  ├─ NO → Dijkstra O((V+E)log V) ✓ Best
│  └─ YES:
│     ├─ Few edges → Bellman-Ford O(V*E)
│     └─ Need all pairs → Floyd-Warshall O(V³)
│
└─ Need all pairs shortest path?
   ├─ Small graph → Floyd-Warshall O(V³)
   └─ Large graph → Run Dijkstra from each source
```

### Minimum Spanning Tree

```
Need MST (minimum spanning tree)?
│
├─ Dense graph (many edges)?
│  └─ Prim's Algorithm O(V²)
│
├─ Sparse graph (few edges)?
│  └─ Kruskal's Algorithm O(E log E)
│
└─ Implementation considerations:
   - Prim's: Better with priority queue for dense graphs
   - Kruskal's: Needs Union-Find data structure
```

### Topological Sort

```
Need to order vertices (DAG)?
│
├─ Choose method:
│  ├─ DFS-based: Simple, intuitive O(V+E)
│  └─ Kahn's (BFS-based): Detect cycles O(V+E)
│
└─ Use when:
   - Build systems (compile order)
   - Course prerequisites
   - Dependency resolution
   - Task scheduling with dependencies
```

---

## 💡 Dynamic Programming vs Greedy

### When to Use Each?

```
Problem requires optimization with constraints?
│
├─ Can greedy approach solve it optimally?
│  ├─ YES (and can prove greedy choice property)
│  │  └─ Use Greedy (faster, simpler)
│  │
│  └─ NO (counterexample exists)
│     └─ Use DP
│
├─ Does problem have optimal substructure?
│  ├─ YES → DP possible
│  └─ NO → Try different approach
│
└─ Overlapping subproblems?
   ├─ YES → DP with memoization helps
   └─ NO → Divide and conquer might be better
```

### Greedy vs DP Comparison

| Aspect | Greedy | DP |
|--------|--------|-----|
| Proof | Complex (must verify) | Recurrence relation |
| Speed | Usually faster | Slower |
| Memory | Usually less | More (memoization) |
| Correctness | Easy to fail | Guaranteed if correct |
| Examples | Activity selection, Huffman | Knapsack, LCS |

---

## 🎯 String Algorithm Selection

```
Need to find pattern in text?
│
├─ Single pattern matching?
│  ├─ Small alphabet → KMP O(n+m)
│  └─ Large alphabet → Rabin-Karp O(n+m) avg
│
├─ Multiple pattern matching?
│  ├─ Many small patterns → Rabin-Karp
│  └─ Many patterns → Aho-Corasick (mention)
│
├─ Palindrome related?
│  ├─ Find longest → Expand around center
│  └─ Check palindrome → Two pointers
│
└─ Similarity/distance?
   ├─ Anagram checking → Sort and compare
   └─ Edit distance → DP O(m*n)
```

---

## 🧮 Complexity Class Comparison

```
O(1) - Instant
  Hash lookup, Array access, Constant operations
  ✓ Always choose if available

O(log n) - Very fast
  Binary search, Balanced tree operations
  ✓ Good for large datasets
  Example: n=1,000,000 → ~20 operations

O(√n) - Fast
  Jump search, factorization
  Good for very large datasets
  Example: n=1,000,000 → ~1,000 operations

O(n) - Linear, acceptable
  Linear search, single pass
  Good for most datasets
  Example: n=1,000,000 → 1,000,000 operations

O(n log n) - Near linear, efficient
  Merge sort, heap operations
  Good for large datasets
  Example: n=1,000,000 → ~20,000,000 operations

O(n²) - Quadratic, slow
  Bubble sort, simple DP
  Only for small datasets (< 10,000)
  Example: n=1,000 → 1,000,000 operations

O(n³) - Cubic, very slow
  Floyd-Warshall, Matrix operations
  Only for tiny inputs (< 500)
  Example: n=100 → 1,000,000 operations

O(2ⁿ) - Exponential, very slow
  Subset generation, exponential recursion
  Only for tiny inputs (< 20)
  Example: n=20 → 1,000,000 operations
```

---

## 🚀 Performance in Real World

### For n = 1,000,000

| Algorithm | Operations | Time (~) |
|-----------|------------|----------|
| O(1) | 1 | < 1 ms |
| O(log n) | 20 | < 1 ms |
| O(√n) | 1,000 | < 1 ms |
| O(n) | 1,000,000 | 1 ms |
| O(n log n) | 20,000,000 | 20 ms |
| O(n²) | 10¹² | 10,000 seconds ❌ |
| O(n³) | 10¹⁸ | Never ❌ |

---

## 🎓 Interview Problem Classification

### By Frequency

**Very Common (40%)**
- Binary search variants
- Two pointers
- Sorting problems
- Hash table usage
- BFS/DFS basics

**Common (30%)**
- Stack/Queue
- BST operations
- Linked list manipulation
- Simple DP (fibonacci, climbing stairs)
- Greedy (activity selection)

**Less Common (20%)**
- Graph algorithms (Dijkstra, Topological)
- Complex DP (knapsack, LCS)
- String algorithms
- Advanced tree problems

**Rare (10%)**
- Segment trees
- Tries
- Advanced graph problems
- Complex system design

---

## 📋 How to Approach Unknown Problem

1. **Understand the Problem**
   - Read carefully
   - Identify input/output
   - Find constraints

2. **Classify the Problem**
   - Sorting? Searching? Graph?
   - Optimization? Counting?
   - Path finding? Connectivity?

3. **Choose Approach**
   - Brute force first (understand)
   - Identify optimization opportunity
   - Apply appropriate algorithm

4. **Implement & Test**
   - Code clean solution
   - Test with examples
   - Handle edge cases
   - Analyze complexity

5. **Optimize if Needed**
   - Better algorithm?
   - Space optimization?
   - Cache/memoization?

---

**Remember**: The best algorithm is the one you can code correctly under time pressure!

