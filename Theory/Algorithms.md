# Algorithms Theory

## Overview
Algorithms are step-by-step procedures to solve a problem or perform a computation. They form the foundation of computer science.

---

## SORTING ALGORITHMS

### Overview
Sorting arranges data in a specific order. Choice depends on:
- Data size
- Memory constraints
- Nature of data (partially sorted, nearly sorted)
- Time complexity requirements

### 1. Bubble Sort
**Time:** O(n²) | **Space:** O(1) | **Stable:** Yes

**Theory:** Repeatedly steps through the list, compares adjacent elements, and swaps them if in wrong order. Like bubbles rising.

**Use Cases:**
- Educational purpose (easy to understand)
- Nearly sorted small datasets
- When stability is required and memory is limited

**Problem:** Sort small datasets, detect if data is already sorted

---

### 2. Selection Sort
**Time:** O(n²) | **Space:** O(1) | **Stable:** No

**Theory:** Divides into sorted and unsorted regions. Finds minimum in unsorted region and places it in sorted region.

**Use Cases:**
- When write operations are expensive
- Small datasets
- Minimizing memory writes

**Problem:** Sort array minimizing swap operations

---

### 3. Insertion Sort
**Time:** O(n²) avg, O(n) best | **Space:** O(1) | **Stable:** Yes

**Theory:** Builds sorted array one item at a time. Shifts elements and inserts at correct position.

**Use Cases:**
- Nearly sorted data
- Online sorting (data arrives sequentially)
- Small arrays (used in Timsort)
- Adaptive sorting

**Problem:** Sort a nearly sorted array efficiently

---

### 4. Merge Sort
**Time:** O(n log n) | **Space:** O(n) | **Stable:** Yes

**Theory:** Divide and conquer. Divides array in half, recursively sorts, then merges sorted halves.

**Use Cases:**
- Large datasets
- When O(n log n) is guaranteed
- External sorting (disk/memory)
- Stable sort required
- Linked list sorting

**Problem:** Count inversions in array (merge sort variant)

---

### 5. Quick Sort
**Time:** O(n log n) avg, O(n²) worst | **Space:** O(log n) | **Stable:** No

**Theory:** Divide and conquer with pivot. Partitions array around pivot, recursively sorts partitions.

**Use Cases:**
- General purpose sorting (fastest average)
- In-place sorting preferred
- Cache-friendly (practical performance)
- Databases and systems software

**Problem:** Find k-th smallest element (Quick Select)

---

### 6. Heap Sort
**Time:** O(n log n) | **Space:** O(1) | **Stable:** No

**Theory:** Builds max-heap, repeatedly extracts maximum element and places at end.

**Use Cases:**
- Guaranteed O(n log n) required
- Memory limited systems
- Finding top-k elements
- Priority queue needs

**Problem:** Find k-th largest element

---

### 7. Counting Sort
**Time:** O(n+k) | **Space:** O(k) | **Stable:** Yes

**Theory:** Count occurrences of each value, reconstruct sorted array.

**Use Cases:**
- Small integer range
- Stable sort required
- Radix sort foundation
- Frequency analysis

**Constraint:** Only for non-negative integers in small range

**Problem:** Sort elements with limited range

---

### 8. Radix Sort
**Time:** O(d*(n+k)) | **Space:** O(n+k) | **Stable:** Yes

**Theory:** Sorts numbers digit by digit using counting sort at each digit position.

**Use Cases:**
- Fixed-length strings
- Integer sorting (fast in practice)
- Network packet sorting
- Lexicographic sorting

**Problem:** Sort phone numbers or postal codes

---

## SEARCHING ALGORITHMS

### 1. Linear Search
**Time:** O(n) | **Space:** O(1)

**Theory:** Sequentially check each element until target found.

**Use Cases:**
- Unsorted data
- Small arrays
- Linked lists
- When simplicity matters

**Problem:** Find all occurrences of element

---

### 2. Binary Search
**Time:** O(log n) | **Space:** O(1) iterative, O(log n) recursive | **Prerequisite:** Sorted array

**Theory:** Eliminates half of remaining elements each iteration.

**Use Cases:**
- Sorted arrays/lists
- Finding boundaries
- First/Last occurrence
- Range queries

**Problem:** Find first occurrence ≥ target value (lower bound)

---

### 3. Jump Search
**Time:** O(√n) | **Space:** O(1) | **Prerequisite:** Sorted array

**Theory:** Jump forward by √n steps, then linear search. Balance between linear and binary.

**Use Cases:**
- When jumping is cheaper than comparison
- Cache-efficient
- External searching
- Embedded systems

**Problem:** Find element in sorted array with expensive comparisons

---

### 4. Interpolation Search
**Time:** O(log log n) best, O(n) worst | **Space:** O(1)

**Theory:** Like looking up word in dictionary. Estimates position based on value distribution.

**Use Cases:**
- Uniformly distributed data
- Numerical data
- Better than binary for large datasets with uniform distribution

**Problem:** Search in uniformly distributed large dataset

---

## DYNAMIC PROGRAMMING

### Theory
**Dynamic Programming** solves complex problems by:
1. **Overlapping Subproblems** - Same subproblems solved multiple times
2. **Optimal Substructure** - Solution from optimal subproblem solutions

**Approaches:**
- **Top-Down (Memoization)** - Recursion with caching
- **Bottom-Up (Tabulation)** - Build solution iteratively

### 1. Fibonacci
**Time:** O(n) DP vs O(2ⁿ) Recursive | **Space:** O(n) or O(1) optimized

**Theory:** Each number is sum of previous two. Classic DP introduction.

**Use Cases:**
- Understanding DP concept
- Performance optimization
- Mathematical sequences
- Fibonacci heap structure

---

### 2. 0/1 Knapsack
**Time:** O(n*W) where W=capacity | **Space:** O(n*W) or O(W) optimized

**Theory:** Select items to maximize value within weight capacity. Each item taken 0 or 1 times.

**Use Cases:**
- Resource allocation
- Portfolio optimization
- Equipment selection
- Cargo loading
- Budget allocation

**Real Example:** Backpack capacity 50kg, select items for max value

---

### 3. Longest Common Subsequence (LCS)
**Time:** O(m*n) | **Space:** O(m*n)

**Theory:** Find longest sequence of characters common to both strings (not necessarily consecutive).

**Use Cases:**
- DNA sequence analysis
- Git diff algorithm
- Plagiarism detection
- Version control systems
- Speech recognition

**Problem:** Find LCS of two strings, reconstruct the actual subsequence

---

### 4. Coin Change
**Time:** O(n*amount) | **Space:** O(amount)

**Theory:** Minimum coins to make amount using unlimited coin denominations.

**Use Cases:**
- Currency exchange
- Change making systems
- Vending machines
- Cashier systems
- Fare calculation

**Variants:** 
- Minimum coins
- Number of ways to make change

---

### 5. Longest Increasing Subsequence (LIS)
**Time:** O(n²) naive, O(n log n) optimized | **Space:** O(n)

**Theory:** Find longest subsequence where elements are in increasing order.

**Use Cases:**
- Stock price analysis (longest growth period)
- Time series data
- Bitonic tour
- Patience sorting
- Card game algorithms

---

### 6. Edit Distance (Levenshtein)
**Time:** O(m*n) | **Space:** O(m*n)

**Theory:** Minimum edits (insert, delete, replace) to transform one string to another.

**Use Cases:**
- Spell checking
- AutoCorrect
- Fuzzy string matching
- DNA sequence alignment
- Optical character recognition (OCR)
- Plagiarism detection

---

### 7. Matrix Chain Multiplication
**Time:** O(n³) | **Space:** O(n²)

**Theory:** Optimal way to parenthesize matrix multiplication to minimize scalar multiplications.

**Use Cases:**
- Graphics pipeline optimization
- Compiler optimization
- Dynamic programming pattern recognition
- Resource scheduling

---

## GRAPH ALGORITHMS

### Graph Traversal

#### 1. Depth First Search (DFS)
**Time:** O(V+E) | **Space:** O(V)

**Theory:** Explore as far as possible along each branch before backtracking. Uses stack.

**Use Cases:**
- Topological sorting
- Detecting cycles
- Strongly connected components
- Maze solving
- Backtracking problems
- Tree traversal

---

#### 2. Breadth First Search (BFS)
**Time:** O(V+E) | **Space:** O(V)

**Theory:** Explore all neighbors at current depth before deeper. Uses queue.

**Use Cases:**
- Shortest path (unweighted)
- Level-order traversal
- Social network analysis
- Web crawler
- Bipartite checking
- Connected components

---

### Shortest Path

#### 3. Dijkstra's Algorithm
**Time:** O((V+E)log V) with min-heap | **Space:** O(V)

**Theory:** Greedy algorithm for shortest path from source. Cannot handle negative weights.

**Use Cases:**
- GPS/Navigation systems
- Network routing (OSPF protocol)
- Social networks (degrees of separation)
- Game development (pathfinding)
- Telecommunication

**Problem:** Find shortest path from one point to all others

---

#### 4. Bellman-Ford
**Time:** O(V*E) | **Space:** O(V)

**Theory:** Can handle negative weights. Detects negative cycles.

**Use Cases:**
- Currency arbitrage detection
- Network routing with losses
- Game state evaluation
- Financial networks

**Advantage over Dijkstra:** Handles negative edge weights

---

#### 5. Floyd-Warshall
**Time:** O(V³) | **Space:** O(V²)

**Theory:** All pairs shortest path. Dynamic programming approach.

**Use Cases:**
- Small dense graphs
- Finding transitive closure
- Network reliability
- Social network analysis

---

### Spanning Trees

#### 6. Prim's Minimum Spanning Tree
**Time:** O(V²) or O((V+E)log V) | **Space:** O(V)

**Theory:** Greedy algorithm building MST by repeatedly adding minimum weight edge.

**Use Cases:**
- Network design (telephone cables)
- Clustering problems
- Game map generation
- Circuit board design

---

#### 7. Kruskal's MST
**Time:** O(E log E) | **Space:** O(V)

**Theory:** Uses Union-Find. Sorts edges, adds minimum weight edges without forming cycles.

**Use Cases:**
- Cable optimization
- Network design
- Cluster analysis
- Game development

---

### Topological Sort
**Time:** O(V+E) | **Space:** O(V)

**Theory:** Linear ordering of vertices in DAG where u comes before v if edge u→v.

**Use Cases:**
- Task scheduling
- Dependency resolution (package managers)
- Build systems
- Course prerequisites
- Compiler optimization

---

## STRING ALGORITHMS

### 1. KMP (Knuth-Morris-Pratt)
**Time:** O(n+m) | **Space:** O(m)

**Theory:** Avoids re-scanning using failure function. Efficient pattern matching.

**Use Cases:**
- Text search engines
- DNA sequence matching
- Log file analysis
- Anti-plagiarism detection

---

### 2. Rabin-Karp
**Time:** O(n+m) average | **Space:** O(1)

**Theory:** Uses rolling hash for pattern matching. Good for multiple pattern search.

**Use Cases:**
- Multiple pattern matching
- Plagiarism detection
- DNA sequence analysis
- Substring search in very large texts

---

### 3. Longest Palindromic Substring
**Time:** O(n²) | **Space:** O(1) expand around center

**Theory:** Find longest palindrome. Two approaches: expand around center or DP.

**Use Cases:**
- Text processing
- Palindrome checking
- Bio-informatics
- Data validation

---

### 4. Anagram Detection
**Time:** O(n log n) or O(n) | **Space:** O(1) or O(k)

**Theory:** Check if two strings are rearrangements of each other.

**Use Cases:**
- Word games
- Anagram solvers
- Duplicate word detection
- Data validation

---

## GREEDY ALGORITHMS

### Theory
Greedy algorithms make locally optimal choices hoping to find global optimum. Works when greedy choice leads to optimal solution.

### 1. Activity Selection
**Time:** O(n log n) | **Space:** O(n)

**Theory:** Select maximum number of non-overlapping activities. Greedy choice: earliest finish time.

**Use Cases:**
- Conference scheduling
- Meeting room allocation
- Resource scheduling
- Project management

---

### 2. Fractional Knapsack
**Time:** O(n log n) | **Space:** O(1)

**Theory:** Maximize value with capacity constraint. Items can be fractionally taken.

**Use Cases:**
- Resource allocation
- Portfolio optimization
- Container loading (liquid goods)
- Budget planning

---

### 3. Huffman Coding
**Time:** O(n log n) | **Space:** O(n)

**Theory:** Build binary tree assigning variable-length codes. Frequent characters get shorter codes.

**Use Cases:**
- Data compression (JPEG, MP3)
- Text compression
- Network transmission
- File archiving

**Efficiency:** Reduces data size by ~30-90% depending on distribution

---

### 4. Job Sequencing with Deadlines
**Time:** O(n log n) | **Space:** O(n)

**Theory:** Schedule jobs to maximize profit respecting deadlines. Greedy: process by profit.

**Use Cases:**
- Task scheduling
- Project management
- Deadline-based systems
- Workload optimization

---

## Comparison

| Category | Best | Good | Worst |
|----------|------|------|-------|
| **Sorting** Small Data | Insertion | Bubble | Quick (pivot issues) |
| **Sorting** Large Data | Merge/Quick | Heap | Bubble |
| **Sorting** Nearly Sorted | Insertion | Bubble | Quick |
| **Searching** Unsorted | Linear | - | Binary |
| **Searching** Sorted | Binary | Jump/Interpolation | Linear |
| **Graph** Unweighted Path | BFS | DFS | Dijkstra |
| **Graph** Weighted Path | Dijkstra | Bellman-Ford | DFS |
| **String** Single Pattern | KMP | Boyer-Moore | Naive |
| **String** Multiple Patterns | Rabin-Karp | Aho-Corasick | KMP |

