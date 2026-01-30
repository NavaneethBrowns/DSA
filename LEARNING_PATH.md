# DSA Learning Path and Quick Reference

## 📚 How to Use This Repository

### 1. **Theory First** 
   - Start with [Theory/DataStructures.md](Theory/DataStructures.md)
   - Then read [Theory/Algorithms.md](Theory/Algorithms.md)
   - Understand concepts, use cases, and time complexities

### 2. **Implementation Study**
   - Review implementations in `DataStructures/` and `Algorithms/`
   - Read the detailed comments explaining the code
   - Understand how theory translates to code

### 3. **Practice Problems**
   - Solve problems in `Problems/DataStructures/`
   - Solve problems in `Problems/Algorithms/`
   - Implement solutions yourself first
   - Compare with provided solutions

---

## 🎯 Learning Roadmap

### Phase 1: Fundamentals (Week 1-2)
**Topics:**
- [ ] Arrays & Strings
- [ ] Linked Lists
- [ ] Stacks
- [ ] Queues

**Practice:**
- [ ] Valid Parentheses
- [ ] Reverse Linked List
- [ ] Two Sum
- [ ] Level Order Traversal

---

### Phase 2: Core Data Structures (Week 2-3)
**Topics:**
- [ ] Binary Search Trees
- [ ] Graphs
- [ ] Hash Tables
- [ ] Heaps

**Practice:**
- [ ] Validate BST
- [ ] Number of Islands
- [ ] Find K Largest Elements
- [ ] Merge Sorted Arrays

---

### Phase 3: Sorting Algorithms (Week 3-4)
**Topics:**
- [ ] Bubble Sort (understand, don't memorize)
- [ ] Selection Sort
- [ ] Insertion Sort
- [ ] Merge Sort
- [ ] Quick Sort
- [ ] Heap Sort

**Practice:**
- [ ] Sort and search variants
- [ ] Find K-th smallest/largest
- [ ] Merge sorted arrays

---

### Phase 4: Searching & Advanced Topics (Week 4-5)
**Topics:**
- [ ] Binary Search
- [ ] Jump Search
- [ ] Interpolation Search

**Practice:**
- [ ] Find in rotated sorted array
- [ ] First/last occurrence
- [ ] Search with boundary conditions

---

### Phase 5: Dynamic Programming (Week 5-7)
**Topics:**
- [ ] Fibonacci (introduction)
- [ ] 0/1 Knapsack
- [ ] Longest Common Subsequence
- [ ] Coin Change
- [ ] Longest Increasing Subsequence
- [ ] Edit Distance
- [ ] Matrix Chain Multiplication

**Practice:**
- [ ] Minimum path sum
- [ ] Word break
- [ ] Climbing stairs variants

---

### Phase 6: Graph Algorithms (Week 7-9)
**Topics:**
- [ ] DFS & BFS
- [ ] Dijkstra's Algorithm
- [ ] Bellman-Ford
- [ ] Floyd-Warshall
- [ ] Topological Sort
- [ ] Minimum Spanning Trees (Prim's, Kruskal's)

**Practice:**
- [ ] Clone graph
- [ ] Course schedule
- [ ] Network delay time
- [ ] Connected components

---

### Phase 7: String & Greedy Algorithms (Week 9-10)
**Topics:**
- [ ] KMP Pattern Matching
- [ ] Rabin-Karp
- [ ] Anagrams & Palindromes
- [ ] Activity Selection
- [ ] Fractional Knapsack
- [ ] Huffman Coding
- [ ] Job Sequencing

**Practice:**
- [ ] Longest palindromic substring
- [ ] Longest substring without repeating characters
- [ ] Regular expression matching

---

## ⏱️ Time Complexity Cheat Sheet

### Sorting
| Algorithm | Best | Average | Worst | Space | Stable |
|-----------|------|---------|-------|-------|--------|
| Bubble | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Selection | O(n²) | O(n²) | O(n²) | O(1) | No |
| Insertion | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Merge | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Quick | O(n log n) | O(n log n) | O(n²) | O(log n) | No |
| Heap | O(n log n) | O(n log n) | O(n log n) | O(1) | No |
| Counting | O(n+k) | O(n+k) | O(n+k) | O(k) | Yes |
| Radix | O(d(n+k)) | O(d(n+k)) | O(d(n+k)) | O(n+k) | Yes |

### Searching
| Algorithm | Time | Space | Notes |
|-----------|------|-------|-------|
| Linear | O(n) | O(1) | Any array |
| Binary | O(log n) | O(1) | Sorted array |
| Jump | O(√n) | O(1) | Sorted array |
| Interpolation | O(log log n) | O(1) | Uniform distribution |

### Data Structures
| DS | Access | Search | Insert | Delete | Space |
|----|--------|--------|--------|--------|-------|
| Array | O(1) | O(n) | O(n) | O(n) | O(n) |
| Linked List | O(n) | O(n) | O(1)* | O(1)* | O(n) |
| Stack | O(n) | O(n) | O(1) | O(1) | O(n) |
| Queue | O(n) | O(n) | O(1) | O(1) | O(n) |
| BST | O(log n) | O(log n) | O(log n) | O(log n) | O(n) |
| Hash Table | - | O(1)* | O(1)* | O(1)* | O(n) |
| Heap | O(1) | O(n) | O(log n) | O(log n) | O(n) |

*Average case or position known

---

## 🔑 Key Concepts to Master

### Recursion & Backtracking
- Understand base cases and recursive cases
- Time/space analysis of recursive functions
- Tail recursion optimization

### Divide & Conquer
- Merge Sort, Quick Sort pattern
- Time complexity: T(n) = aT(n/b) + f(n)
- Master Theorem for analysis

### Greedy Algorithms
- Prove greedy choice leads to optimal solution
- Activity selection, fractional knapsack
- When to use vs when not to use

### Dynamic Programming
- **Overlapping Subproblems**: Same subproblems solved multiple times
- **Optimal Substructure**: Solution from optimal subproblem solutions
- Two approaches: Top-down (memoization) vs Bottom-up (tabulation)

### Graphs
- Representation: Adjacency list vs matrix
- DFS: Use stack, go deep first
- BFS: Use queue, go wide first
- Weighted vs unweighted: Different algorithms

---

## 📊 When to Use What

### Sorting
- **Small arrays or nearly sorted**: Insertion Sort
- **General purpose**: Quick Sort or Merge Sort
- **Guaranteed O(n log n)**: Merge Sort
- **Limited memory**: Quick Sort
- **Stable required**: Merge Sort, Counting Sort
- **Linked lists**: Merge Sort

### Data Structures
- **Need fast lookup**: Hash Table (O(1))
- **Need ordering**: BST (O(log n))
- **Need LIFO**: Stack
- **Need FIFO**: Queue
- **Need min/max**: Heap
- **Prefer simplicity**: Array

### Algorithms
- **Shortest path**: Dijkstra (non-negative), Bellman-Ford (negative)
- **All pairs**: Floyd-Warshall
- **Topological order**: Kahn's or DFS
- **Pattern matching**: KMP (single), Rabin-Karp (multiple)
- **Max value with constraints**: Knapsack (DP)
- **Optimal scheduling**: Greedy (Activity, Job Sequencing)

---

## 💡 Pro Tips

1. **Time Complexity Analysis**
   - Count loops and recursive calls
   - Nested loops multiply: O(n²), O(n³)
   - Sequential operations add: O(n) + O(n) = O(n)

2. **Space Complexity**
   - Count extra space used
   - Don't count input/output space
   - Recursion stack counts

3. **Problem Solving Strategy**
   - Start with brute force (understand problem)
   - Identify redundant computations
   - Optimize: DP, greedy, or better algorithm
   - Implement and test

4. **Common Patterns**
   - Two pointers: Fast/slow, start/end
   - Sliding window: For substring/subarray
   - Prefix sum: For range queries
   - Memoization: For DP top-down
   - Tabulation: For DP bottom-up

5. **Testing**
   - Edge cases: Empty, single element, duplicates
   - Boundary conditions: Start, end, middle
   - Large inputs: Performance testing
   - Special cases: Negative numbers, zeros

---

## 📖 Additional Resources

### Study Files
- `Theory/DataStructures.md` - Detailed theory with examples
- `Theory/Algorithms.md` - Algorithm explanations and comparisons
- `Problems/DataStructures/Problems.js` - DS practice problems
- `Problems/Algorithms/Problems.js` - Algorithm practice problems

### Code Organization
```
DSA/
├── DataStructures/          # 7 core data structures
├── Algorithms/
│   ├── Sorting/            # 9 sorting algorithms
│   ├── Searching/          # 4 searching algorithms
│   ├── DynamicProgramming/ # 7 DP problems
│   ├── GraphAlgorithms/    # 8 graph algorithms
│   ├── StringAlgorithms/   # 4 string algorithms
│   └── Greedy/             # 4 greedy algorithms
├── Theory/                 # Comprehensive theory
└── Problems/               # Practice problems with solutions
```

---

## ✅ Self-Assessment Checklist

- [ ] Understand array vs linked list tradeoffs
- [ ] Can implement stack, queue, BST from scratch
- [ ] Know difference between DFS and BFS
- [ ] Can explain when to use which sorting algorithm
- [ ] Understand DP: overlapping subproblems, memoization
- [ ] Can trace through quick sort pivot selection
- [ ] Know time complexity of all major algorithms
- [ ] Can solve 2-3 medium level problems
- [ ] Can explain space-time tradeoff
- [ ] Can optimize brute force to efficient solution

---

## 🚀 Next Steps

1. **Master Fundamentals**: DS and Basic Algorithms
2. **Practice Daily**: 1-2 problems every day
3. **Deep Dive**: Understand every line of code
4. **Build Projects**: Apply learning to real problems
5. **Interview Prep**: Focus on most common problems
6. **Advanced Topics**: Segment trees, Tries, etc.

---

**Remember**: Consistent practice > Reading code
               Understanding > Memorizing
               Problem solving > Algorithm recall

Good luck with your DSA journey! 🎉
