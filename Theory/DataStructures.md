# Data Structures Theory

## Overview
Data structures are specialized formats for organizing, processing, accessing, and storing data. They enable efficient algorithms and are fundamental to computer science.

---

## 1. Linked List

### Theory
A **Linked List** is a linear data structure consisting of nodes, where each node contains:
- **Data**: The value stored in the node
- **Pointer/Reference**: Link to the next node (and previous in doubly-linked lists)

**Key Characteristics:**
- Dynamic memory allocation
- Non-contiguous memory locations
- Sequential access (O(n) to access an element)
- Efficient insertion/deletion at known positions

**Time Complexities:**
- Access: O(n)
- Search: O(n)
- Insertion: O(1) - if position is known
- Deletion: O(1) - if position is known

### Use Cases
1. **Browser History** - Back/Forward functionality
2. **Music Playlist** - Navigation between songs
3. **Undo/Redo Functionality** - Maintaining action history
4. **Polynomial Representation** - Terms with coefficients
5. **Memory Management** - Free memory blocks
6. **LRU Cache Implementation**
7. **Social Media Feeds** - Dynamic content loading

### Advantages
- Dynamic sizing
- Efficient insertion/deletion
- No memory waste

### Disadvantages
- Slow random access
- Extra memory for pointers
- Cache-unfriendly

---

## 2. Stack (LIFO - Last In First Out)

### Theory
A **Stack** is a linear data structure following LIFO principle where:
- Elements are added and removed from the same end (top)
- Last element added is first element removed

**Operations:**
- **Push**: Add element to top - O(1)
- **Pop**: Remove element from top - O(1)
- **Peek**: View top element - O(1)

### Use Cases
1. **Function Call Stack** - Runtime execution management
2. **Undo/Redo** - Text editors, design tools
3. **Expression Evaluation** - Converting infix to postfix
4. **Backtracking** - Maze solving, N-Queens problem
5. **Balanced Parentheses** - Checking valid brackets
6. **DFS (Depth First Search)** - Graph traversal
7. **Browser History** - Back button functionality
8. **Tower of Hanoi** - Recursive problem solving

### Real-World Example
```
Browser history: [google] → [github] → [stackoverflow]
Pressing back: [stackoverflow] → [github] → [google]
```

---

## 3. Queue (FIFO - First In First Out)

### Theory
A **Queue** is a linear data structure following FIFO principle where:
- Elements are added at rear (enqueue)
- Elements are removed from front (dequeue)

**Operations:**
- **Enqueue**: Add element at rear - O(1)
- **Dequeue**: Remove element from front - O(1)
- **Peek**: View front element - O(1)

### Use Cases
1. **CPU Scheduling** - Process management
2. **Printer Queue** - Job scheduling
3. **BFS (Breadth First Search)** - Graph traversal
4. **Customer Service** - Ticket management (FCFS)
5. **Keyboard Buffer** - Character input handling
6. **Traffic Flow** - Vehicle management at intersections
7. **Message Queues** - Distributed systems (RabbitMQ, Kafka)
8. **Tree Level-Order Traversal** - Visiting nodes level by level

### Variants
- **Circular Queue** - Memory efficient
- **Priority Queue** - Elements with priorities (min/max heap)
- **Deque (Double Ended Queue)** - Add/remove from both ends

---

## 4. Binary Search Tree (BST)

### Theory
A **Binary Search Tree** is a binary tree where:
- Left subtree nodes < parent node
- Right subtree nodes > parent node
- No duplicate values
- Enables binary search

**Time Complexities (Average):**
- Search: O(log n)
- Insertion: O(log n)
- Deletion: O(log n)
- Traversal: O(n)

**Note:** Worst case O(n) if tree is skewed (like linked list)

### Use Cases
1. **Database Indexing** - Fast data retrieval
2. **File Systems** - Directory structures
3. **AutoComplete** - Prefix searching
4. **Symbol Tables** - Compiler design
5. **Expression Trees** - Mathematical expressions
6. **Balanced BSTs (AVL, Red-Black)** - Guarantees O(log n)
7. **Priority Queues** - With Heap property
8. **Range Queries** - Find elements in range

### Traversal Methods
- **Inorder** (Left, Root, Right) - Sorted sequence
- **Preorder** (Root, Left, Right) - Copy tree
- **Postorder** (Left, Right, Root) - Delete tree
- **Level-order** (Breadth-First) - Level by level

---

## 5. Graph

### Theory
A **Graph** is a non-linear data structure consisting of:
- **Vertices (Nodes)**: Data points
- **Edges**: Connections between vertices
- **Weight**: Cost or distance (for weighted graphs)

**Graph Types:**
- Directed vs Undirected
- Weighted vs Unweighted
- Cyclic vs Acyclic

**Representations:**
- Adjacency List (space efficient - O(V+E))
- Adjacency Matrix (fast lookup - O(V²))

### Use Cases
1. **Social Networks** - Friend connections
2. **GPS/Maps** - Route finding
3. **Computer Networks** - Node communication
4. **Recommendation Systems** - User preferences
5. **Web Crawling** - Link traversal
6. **Game AI** - Pathfinding (A* algorithm)
7. **Circuit Design** - Component connections
8. **Airline Routes** - Flight connections
9. **Dependency Resolution** - Package management
10. **Compiler Design** - Data flow analysis

### Graph Algorithms
- DFS/BFS - Traversal
- Dijkstra - Shortest path
- Bellman-Ford - Handles negative weights
- Floyd-Warshall - All pairs shortest path
- Topological Sort - Dependency ordering
- MST (Minimum Spanning Tree) - Prim's, Kruskal's

---

## 6. Hash Table (Hash Map)

### Theory
A **Hash Table** uses a hash function to map keys to values for O(1) average lookup.

**Components:**
- **Hash Function** - Converts key to array index
- **Collision Handling** - Chaining or Open Addressing
- **Load Factor** - Ratio of entries to table size

**Time Complexities (Average):**
- Search: O(1)
- Insertion: O(1)
- Deletion: O(1)

**Worst case:** O(n) if many collisions

### Use Cases
1. **Caching** - Fast data access (Redis, Memcached)
2. **Database Indexing** - Primary key lookup
3. **Symbol Tables** - Compiler/Interpreter
4. **Implementing Sets** - Unique elements
5. **Counting Frequencies** - Word count, character frequency
6. **Two Sum Problem** - Finding pairs
7. **Anagram Detection** - Character mapping
8. **Duplicate Detection** - Finding duplicates quickly
9. **Memoization** - Dynamic programming
10. **URL Shortener** - Mapping long URLs to short codes

### Collision Resolution
- **Chaining** - Each bucket is a linked list
- **Linear Probing** - Find next empty slot
- **Quadratic Probing** - Quadratic jumps
- **Double Hashing** - Second hash function

---

## 7. Heap

### Theory
A **Heap** is a complete binary tree with heap property:
- **Min Heap**: Parent ≤ Children (root is minimum)
- **Max Heap**: Parent ≥ Children (root is maximum)

**Operations:**
- Insert: O(log n)
- Extract Min/Max: O(log n)
- Peek Min/Max: O(1)
- Heapify: O(n)

**Represented as Array:**
- Parent at index i
- Left child at 2i + 1
- Right child at 2i + 2

### Use Cases
1. **Priority Queues** - Task scheduling with priorities
2. **Heap Sort** - Efficient sorting O(n log n)
3. **Dijkstra's Algorithm** - Shortest path
4. **Prim's MST** - Minimum spanning tree
5. **Huffman Coding** - Data compression
6. **K-th Largest Element** - Selection problems
7. **Median Finding** - Sliding window median
8. **Load Balancing** - Task distribution
9. **Event Scheduling** - Game development
10. **Network Bandwidth Management**

### Heap Variants
- **Fibonacci Heap** - Better amortized time
- **Binomial Heap** - Merging heaps
- **Pairing Heap** - Practical performance
- **D-ary Heap** - Heaps with d children

---

## Summary Table

| DS | Access | Search | Insert | Delete | Space | Best Use Case |
|----|--------|--------|--------|--------|-------|---------------|
| Array | O(1) | O(n) | O(n) | O(n) | O(n) | Random access |
| Linked List | O(n) | O(n) | O(1)* | O(1)* | O(n) | Insertions |
| Stack | O(n) | O(n) | O(1) | O(1) | O(n) | LIFO |
| Queue | O(n) | O(n) | O(1) | O(1) | O(n) | FIFO |
| BST | O(log n) | O(log n) | O(log n) | O(log n) | O(n) | Sorted data |
| Hash Table | O(1)* | O(1)* | O(1)* | O(1)* | O(n) | Fast lookup |
| Heap | O(1) | O(n) | O(log n) | O(log n) | O(n) | Priority |

*Average case, position known for Linked List
