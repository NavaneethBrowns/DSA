# Data Structures and Algorithms in JavaScript

A comprehensive collection of Data Structures and Algorithms implemented in JavaScript.

## 📁 Project Structure

```
DSA/
├── DataStructures/
│   ├── LinkedList.js
│   ├── Stack.js
│   ├── Queue.js
│   ├── BinarySearchTree.js
│   ├── Graph.js
│   ├── HashTable.js
│   └── Heap.js
│
├── Algorithms/
│   ├── Sorting/
│   │   ├── BubbleSort.js
│   │   ├── SelectionSort.js
│   │   ├── InsertionSort.js
│   │   ├── MergeSort.js
│   │   ├── QuickSort.js
│   │   ├── HeapSort.js
│   │   ├── CountingSort.js
│   │   ├── RadixSort.js
│   │   └── ShellSort.js
│   │
│   ├── Searching/
│   │   ├── BinarySearch.js
│   │   ├── LinearSearch.js
│   │   ├── JumpSearch.js
│   │   └── InterpolationSearch.js
│   │
│   ├── DynamicProgramming/
│   │   ├── Fibonacci.js
│   │   ├── Knapsack.js
│   │   ├── LongestCommonSubsequence.js
│   │   ├── CoinChange.js
│   │   ├── LongestIncreasingSubsequence.js
│   │   ├── EditDistance.js
│   │   └── MatrixChainMultiplication.js
│   │
│   ├── GraphAlgorithms/
│   │   ├── DFS.js
│   │   ├── BFS.js
│   │   ├── Dijkstra.js
│   │   ├── BellmanFord.js
│   │   ├── FloydWarshall.js
│   │   ├── TopologicalSort.js
│   │   ├── PrimMST.js
│   │   └── KruskalMST.js
│   │
│   ├── StringAlgorithms/
│   │   ├── KMP.js
│   │   ├── RabinKarp.js
│   │   ├── LongestPalindrome.js
│   │   └── Anagram.js
│   │
│   └── Greedy/
│       ├── ActivitySelection.js
│       ├── FractionalKnapsack.js
│       ├── HuffmanCoding.js
│       └── JobSequencing.js
```

## 🚀 Usage

Each file can be imported and used as a module:

```javascript
const LinkedList = require('./DataStructures/LinkedList');
const { bubbleSort } = require('./Algorithms/Sorting/BubbleSort');
const { binarySearchIterative } = require('./Algorithms/Searching/BinarySearch');

// Create a linked list
const list = new LinkedList();
list.append(10);
list.append(20);
list.print();

// Sort an array
const arr = [64, 34, 25, 12, 22, 11, 90];
const sorted = bubbleSort(arr);
console.log(sorted);

// Search in sorted array
const index = binarySearchIterative(sorted, 25);
console.log(index);
```

## 📚 Data Structures

- **LinkedList**: Singly linked list with insert, delete, reverse operations
- **Stack**: LIFO data structure
- **Queue**: FIFO data structure
- **Binary Search Tree**: Self-balancing BST with traversal methods
- **Graph**: Adjacency list implementation with DFS/BFS
- **Hash Table**: Hash map with collision handling
- **Heap**: Min and Max heap implementations

## 🔍 Algorithms

### Sorting
- Bubble Sort (O(n²))
- Selection Sort (O(n²))
- Insertion Sort (O(n²))
- Merge Sort (O(n log n))
- Quick Sort (O(n log n))
- Heap Sort (O(n log n))
- Counting Sort (O(n+k))
- Radix Sort (O(d*(n+k)))
- Shell Sort (O(n log n))

### Searching
- Linear Search (O(n))
- Binary Search (O(log n))
- Jump Search (O(√n))
- Interpolation Search (O(log log n))

### Dynamic Programming
- Fibonacci Numbers
- 0/1 Knapsack
- Longest Common Subsequence
- Coin Change
- Longest Increasing Subsequence
- Edit Distance
- Matrix Chain Multiplication

### Graph Algorithms
- Depth First Search
- Breadth First Search
- Dijkstra's Shortest Path
- Bellman-Ford Algorithm
- Floyd-Warshall Algorithm
- Topological Sort
- Prim's MST
- Kruskal's MST

### String Algorithms
- KMP Pattern Matching
- Rabin-Karp Algorithm
- Longest Palindromic Substring
- Anagram Detection

### Greedy Algorithms
- Activity Selection
- Fractional Knapsack
- Huffman Coding
- Job Sequencing

## 📝 License

Free to use for learning purposes.

## 🤝 Contributing

Feel free to add more algorithms and data structures!
