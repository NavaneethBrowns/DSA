/**
 * HEAP DATA STRUCTURE (Min and Max Heap)
 * 
 * THEORY:
 * A complete binary tree with heap property:
 * - Min Heap: Parent ≤ Children (root is minimum)
 * - Max Heap: Parent ≥ Children (root is maximum)
 * 
 * OPERATIONS:
 * - Insert: Add at end, heapify up - O(log n)
 * - Extract Min/Max: Remove root, heapify down - O(log n)
 * - Peek Min/Max: View root - O(1)
 * - Build Heap: From unsorted array - O(n)
 * 
 * ARRAY REPRESENTATION:
 * - Parent at index i
 * - Left child at 2i + 1
 * - Right child at 2i + 2
 * 
 * TIME COMPLEXITIES:
 * - Insert: O(log n)
 * - Extract: O(log n)
 * - Peek: O(1)
 * - Build: O(n)
 * 
 * SPACE COMPLEXITY: O(n)
 * 
 * USE CASES:
 * 1. Priority Queues (Task scheduling with priorities)
 * 2. Heap Sort (Efficient sorting O(n log n))
 * 3. Dijkstra's Algorithm (Shortest path)
 * 4. Prim's MST (Minimum spanning tree)
 * 5. Huffman Coding (Data compression)
 * 6. K-th Largest Element (Selection problems)
 * 7. Median Finding (Sliding window median)
 * 8. Load Balancing (Task distribution)
 * 9. Event Scheduling (Game development)
 * 10. Network Bandwidth Management
 * 11. Heap profiling (Memory analysis)
 * 12. Streaming data processing
 * 
 * HEAP VARIANTS:
 * - Fibonacci Heap: Better amortized time
 * - Binomial Heap: Good for merging heaps
 * - Pairing Heap: Practical performance
 * - D-ary Heap: Heaps with d children instead of 2
 * - Leftist Heap: For efficient merging
 * 
 * ADVANTAGES:
 * - Efficient priority queue implementation
 * - O(log n) insertion and deletion
 * - Space efficient
 * - Cache friendly (array-based)
 * 
 * DISADVANTAGES:
 * - Not search efficient (no ordering except top)
 * - Heapifying can be expensive
 * - Not stable
 */

class MinHeap {
  constructor() {
    this.heap = [];
  }

  // Get parent index
  getParentIndex(index) {
    return Math.floor((index - 1) / 2);
  }

  // Get left child index
  getLeftChildIndex(index) {
    return 2 * index + 1;
  }

  // Get right child index
  getRightChildIndex(index) {
    return 2 * index + 2;
  }

  // Swap elements
  swap(index1, index2) {
    [this.heap[index1], this.heap[index2]] = [this.heap[index2], this.heap[index1]];
  }

  // Insert element
  insert(value) {
    this.heap.push(value);
    this.heapifyUp(this.heap.length - 1);
  }

  // Remove minimum element
  extractMin() {
    if (this.heap.length === 0) return null;
    if (this.heap.length === 1) return this.heap.pop();

    const min = this.heap[0];
    this.heap[0] = this.heap.pop();
    this.heapifyDown(0);
    return min;
  }

  // Heapify up
  heapifyUp(index) {
    while (index > 0) {
      const parentIndex = this.getParentIndex(index);
      if (this.heap[parentIndex] > this.heap[index]) {
        this.swap(parentIndex, index);
        index = parentIndex;
      } else {
        break;
      }
    }
  }

  // Heapify down
  heapifyDown(index) {
    while (true) {
      let smallest = index;
      const leftChildIndex = this.getLeftChildIndex(index);
      const rightChildIndex = this.getRightChildIndex(index);

      if (leftChildIndex < this.heap.length && this.heap[leftChildIndex] < this.heap[smallest]) {
        smallest = leftChildIndex;
      }

      if (rightChildIndex < this.heap.length && this.heap[rightChildIndex] < this.heap[smallest]) {
        smallest = rightChildIndex;
      }

      if (smallest !== index) {
        this.swap(index, smallest);
        index = smallest;
      } else {
        break;
      }
    }
  }

  // Get minimum element
  getMin() {
    return this.heap[0];
  }

  // Get heap size
  size() {
    return this.heap.length;
  }

  // Check if empty
  isEmpty() {
    return this.heap.length === 0;
  }

  // Print heap
  print() {
    console.log(this.heap);
  }
}

// Max Heap
class MaxHeap {
  constructor() {
    this.heap = [];
  }

  getParentIndex(index) {
    return Math.floor((index - 1) / 2);
  }

  getLeftChildIndex(index) {
    return 2 * index + 1;
  }

  getRightChildIndex(index) {
    return 2 * index + 2;
  }

  swap(index1, index2) {
    [this.heap[index1], this.heap[index2]] = [this.heap[index2], this.heap[index1]];
  }

  insert(value) {
    this.heap.push(value);
    this.heapifyUp(this.heap.length - 1);
  }

  extractMax() {
    if (this.heap.length === 0) return null;
    if (this.heap.length === 1) return this.heap.pop();

    const max = this.heap[0];
    this.heap[0] = this.heap.pop();
    this.heapifyDown(0);
    return max;
  }

  heapifyUp(index) {
    while (index > 0) {
      const parentIndex = this.getParentIndex(index);
      if (this.heap[parentIndex] < this.heap[index]) {
        this.swap(parentIndex, index);
        index = parentIndex;
      } else {
        break;
      }
    }
  }

  heapifyDown(index) {
    while (true) {
      let largest = index;
      const leftChildIndex = this.getLeftChildIndex(index);
      const rightChildIndex = this.getRightChildIndex(index);

      if (leftChildIndex < this.heap.length && this.heap[leftChildIndex] > this.heap[largest]) {
        largest = leftChildIndex;
      }

      if (rightChildIndex < this.heap.length && this.heap[rightChildIndex] > this.heap[largest]) {
        largest = rightChildIndex;
      }

      if (largest !== index) {
        this.swap(index, largest);
        index = largest;
      } else {
        break;
      }
    }
  }

  getMax() {
    return this.heap[0];
  }

  size() {
    return this.heap.length;
  }

  isEmpty() {
    return this.heap.length === 0;
  }

  print() {
    console.log(this.heap);
  }
}

module.exports = { MinHeap, MaxHeap };
