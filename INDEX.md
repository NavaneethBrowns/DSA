# DSA Comprehensive Index

## 📁 Complete File Structure

```
DSA/
│
├── README.md                          # Main project overview
├── LEARNING_PATH.md                   # Study guide & roadmap
├── package.json                       # Project metadata
│
├── DataStructures/                    # Core data structures
│   ├── LinkedList.js                 # O(1) insert/delete, O(n) access
│   ├── Stack.js                      # LIFO - O(1) push/pop
│   ├── Queue.js                      # FIFO - O(1) enqueue/dequeue
│   ├── BinarySearchTree.js           # O(log n) search/insert/delete
│   ├── Graph.js                      # Adjacency list implementation
│   ├── HashTable.js                  # O(1) average lookup
│   └── Heap.js                       # O(log n) insert/extract
│
├── Algorithms/
│   │
│   ├── Sorting/                      # 9 sorting algorithms
│   │   ├── BubbleSort.js            # O(n²) - Simple, stable
│   │   ├── SelectionSort.js         # O(n²) - Minimal writes
│   │   ├── InsertionSort.js         # O(n²) - Good for nearly sorted
│   │   ├── MergeSort.js             # O(n log n) - Stable, predictable
│   │   ├── QuickSort.js             # O(n log n) avg - Fast in practice
│   │   ├── HeapSort.js              # O(n log n) - Guaranteed, in-place
│   │   ├── CountingSort.js          # O(n+k) - Non-comparative
│   │   ├── RadixSort.js             # O(d*(n+k)) - Digit-by-digit
│   │   └── ShellSort.js             # O(n log n) - Diminishing gaps
│   │
│   ├── Searching/                    # 4 searching algorithms
│   │   ├── BinarySearch.js          # O(log n) - Requires sorted array
│   │   ├── LinearSearch.js          # O(n) - Any array
│   │   ├── JumpSearch.js            # O(√n) - Between linear and binary
│   │   └── InterpolationSearch.js   # O(log log n) - For uniform distribution
│   │
│   ├── DynamicProgramming/           # 7 DP algorithms
│   │   ├── Fibonacci.js             # O(n) optimized - Classic DP intro
│   │   ├── Knapsack.js              # O(n*W) - Resource allocation
│   │   ├── CoinChange.js            # O(n*amount) - Min coins problem
│   │   ├── LongestCommonSubsequence.js # O(m*n) - String matching
│   │   ├── LongestIncreasingSubsequence.js # O(n²) or O(n log n)
│   │   ├── EditDistance.js          # O(m*n) - Levenshtein distance
│   │   └── MatrixChainMultiplication.js # O(n³) - Optimal bracketing
│   │
│   ├── GraphAlgorithms/              # 8 graph algorithms
│   │   ├── DFS.js                   # O(V+E) - Depth-first traversal
│   │   ├── BFS.js                   # O(V+E) - Breadth-first traversal
│   │   ├── Dijkstra.js              # O((V+E)log V) - Shortest path
│   │   ├── BellmanFord.js           # O(V*E) - Handles negative weights
│   │   ├── FloydWarshall.js         # O(V³) - All pairs shortest path
│   │   ├── TopologicalSort.js       # O(V+E) - DAG ordering
│   │   ├── PrimMST.js               # O(V²) or O((V+E)log V) - MST
│   │   └── KruskalMST.js            # O(E log E) - MST with union-find
│   │
│   ├── StringAlgorithms/             # 4 string algorithms
│   │   ├── KMP.js                   # O(n+m) - Pattern matching
│   │   ├── RabinKarp.js             # O(n+m) avg - Rolling hash
│   │   ├── LongestPalindrome.js     # O(n²) - Palindrome search
│   │   └── Anagram.js               # O(n log n) - Anagram detection
│   │
│   └── Greedy/                       # 4 greedy algorithms
│       ├── ActivitySelection.js      # O(n log n) - Schedule optimization
│       ├── FractionalKnapsack.js    # O(n log n) - Resource packing
│       ├── HuffmanCoding.js         # O(n log n) - Data compression
│       └── JobSequencing.js         # O(n log n) - Job scheduling
│
├── Theory/                           # Comprehensive theory documents
│   ├── DataStructures.md            # DS concepts, use cases, analysis
│   └── Algorithms.md                # Algorithm categories, comparisons
│
└── Problems/                         # Practice problems & solutions
    ├── DataStructures/              # DS practice problems
    │   └── Problems.js              # 7 problems with detailed solutions
    └── Algorithms/                  # Algorithm practice problems
        └── Problems.js              # 10 problems with detailed solutions
```

---

## 🎯 Algorithm Categories

### By Time Complexity
**O(1)** - Constant
- Heap peek, Hash table lookup, Array access

**O(log n)** - Logarithmic
- Binary search, Balanced BST operations, Heap operations

**O(n)** - Linear
- Linear search, Counting sort, Linked list traversal

**O(n log n)** - Linearithmic
- Merge sort, Quick sort, Heap sort, Efficient sorting

**O(n²)** - Quadratic
- Bubble sort, Selection sort, Insertion sort, Naive DP

**O(n³)** - Cubic
- Floyd-Warshall, Matrix chain multiplication

**O(2ⁿ)** - Exponential
- Recursive fibonacci, Subset generation

**O(n!)** - Factorial
- Permutations, Brute force combinations

---

## 🔍 Quick Lookup by Problem Type

### String Problems
- Pattern matching: KMP, Rabin-Karp
- Palindrome: Longest palindrome substring
- Anagrams: Group anagrams, anagram detection
- Substrings: Longest without repeating, pattern matching

### Array/List Problems
- Sorting variants: All sorting algorithms
- Searching: All searching algorithms
- Two sum, merge, rotate, etc.

### Dynamic Programming
- Fibonacci & sequences
- Knapsack variants
- Longest subsequence/substring
- Coin change & payment
- Edit distance & string alignment
- Path problems

### Graph Problems
- Traversal: DFS, BFS
- Shortest path: Dijkstra, Bellman-Ford, Floyd-Warshall
- Spanning trees: Prim's, Kruskal's
- Topological sort
- Cycle detection
- Connected components

### Greedy Problems
- Activity selection
- Knapsack (fractional)
- Huffman coding
- Job scheduling
- Interval scheduling

---

## 💼 Real-World Applications

### Sorting
- Database query optimization
- File systems
- Search engine indexing
- Data analysis

### Searching
- Database indexing
- Search engines
- Autocomplete systems
- Binary search in collections

### Data Structures
- **Linked Lists**: Browser history, playlists
- **Stacks**: Undo/redo, function calls, expression evaluation
- **Queues**: Task scheduling, printer queues, message systems
- **BST**: Database indexing, symbol tables
- **Graphs**: Social networks, GPS navigation, networks
- **Hash Tables**: Caching, databases, counting
- **Heaps**: Priority queues, scheduling, streaming algorithms

### Graph Algorithms
- **Dijkstra**: Navigation apps, network routing
- **Bellman-Ford**: Network protocols, flight routing
- **Topological Sort**: Build systems, dependency resolution
- **MST**: Network design, clustering

### Dynamic Programming
- **Knapsack**: Resource allocation, portfolio optimization
- **LCS**: Version control (git diff), DNA analysis
- **Edit Distance**: Spell checking, plagiarism detection
- **Coin Change**: Currency systems, change making

### Greedy
- **Activity Selection**: Meeting scheduling
- **Huffman Coding**: Data compression
- **Job Sequencing**: Manufacturing, task scheduling

---

## 📊 Space-Time Complexity Table

### Sorting Algorithms Comparison
```
Algorithm      | Time (Avg)   | Time (Worst) | Space  | Stable | In-place
Bubble         | O(n²)        | O(n²)        | O(1)   | Yes    | Yes
Selection      | O(n²)        | O(n²)        | O(1)   | No     | Yes
Insertion      | O(n²)        | O(n²)        | O(1)   | Yes    | Yes
Merge          | O(n log n)   | O(n log n)   | O(n)   | Yes    | No
Quick          | O(n log n)   | O(n²)        | O(log n)| No    | Yes
Heap           | O(n log n)   | O(n log n)   | O(1)   | No     | Yes
Counting       | O(n+k)       | O(n+k)       | O(k)   | Yes    | No
Radix          | O(d(n+k))    | O(d(n+k))    | O(n+k) | Yes    | No
```

### Data Structure Operations
```
DS             | Access | Search | Insert | Delete | Space
Array          | O(1)   | O(n)   | O(n)   | O(n)   | O(n)
Linked List    | O(n)   | O(n)   | O(1)*  | O(1)*  | O(n)
Stack          | O(n)   | O(n)   | O(1)   | O(1)   | O(n)
Queue          | O(n)   | O(n)   | O(1)   | O(1)   | O(n)
BST            | O(log n)| O(log n)| O(log n)| O(log n)| O(n)
Hash Table     | —      | O(1)*  | O(1)*  | O(1)*  | O(n)
Heap           | O(1)   | O(n)   | O(log n)| O(log n)| O(n)
Graph (AL)     | —      | O(V+E) | O(1)   | O(V+E) | O(V+E)
Graph (AM)     | —      | O(V²)  | O(1)   | O(1)   | O(V²)
```
*Average case or position known

---

## 🎓 Difficulty Progression

### Beginner
1. Arrays and basic operations
2. Linked lists
3. Stacks and queues
4. Simple sorting (bubble, insertion)
5. Linear search

### Intermediate
1. Binary search
2. Merge sort, quick sort
3. Binary search trees
4. Hash tables
5. DFS, BFS on graphs
6. Basic DP (fibonacci)

### Advanced
1. Dijkstra's algorithm
2. Knapsack problem variants
3. Graph coloring
4. Advanced DP (edit distance, LCS)
5. Topological sort
6. Segment trees, tries

### Expert
1. All algorithms combinations
2. Performance optimization
3. System design applications
4. Advanced greedy problems
5. Complex DP optimizations
6. Network flow algorithms

---

## 🚀 Usage Examples

### Find a File
- Looking for "Find K largest elements"? → `Theory/DataStructures.md` (Heap section)
- Looking for "Sort an array"? → `Algorithms/Sorting/` (choose algorithm)
- Need "Shortest path"? → `Algorithms/GraphAlgorithms/Dijkstra.js`

### Learn a Topic
1. Read theory in `Theory/` folder
2. Study implementation in `Algorithms/` or `DataStructures/`
3. Solve practice problems in `Problems/`

### Practice Problems
- Data structure problems: `Problems/DataStructures/Problems.js`
- Algorithm problems: `Problems/Algorithms/Problems.js`
- Each with detailed explanation and multiple solutions

---

## 📚 Study Tips

1. **Understand before memorizing**: Know WHY an algorithm works
2. **Time complexity analysis**: Learn to derive, not just recall
3. **Implement from scratch**: Type code, don't copy-paste
4. **Trace through examples**: Follow algorithm step-by-step
5. **Optimize incrementally**: Brute force → DP → Greedy
6. **Practice variations**: Different problem formulations

---

**Last Updated**: January 2026
**Total Implementations**: 37+ algorithms and data structures
**Practice Problems**: 17 comprehensive problems with solutions

