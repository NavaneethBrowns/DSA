/**
 * QUEUE DATA STRUCTURE (FIFO - First In First Out)
 * 
 * THEORY:
 * Linear data structure where elements are added at rear
 * and removed from front. First added is first removed.
 * 
 * Operations:
 * - Enqueue: Add element at rear - O(1)
 * - Dequeue: Remove element from front - O(1)
 * - Front: View first element - O(1)
 * - isEmpty: Check if empty - O(1)
 * 
 * SPACE COMPLEXITY: O(n)
 * 
 * USE CASES:
 * 1. CPU Process Scheduling
 * 2. Printer Queue (Job management)
 * 3. BFS (Breadth First Search)
 * 4. Customer Service (Ticket system)
 * 5. Keyboard Buffer (Character input)
 * 6. Traffic Flow (Vehicle management at intersections)
 * 7. Message Queues (Distributed systems like RabbitMQ, Kafka)
 * 8. Tree Level-Order Traversal
 * 9. Cache (FIFO cache)
 * 10. Breadcrumbs in navigation
 * 
 * VARIANTS:
 * - Circular Queue: Efficient memory usage
 * - Priority Queue: Elements with priorities (min/max heap)
 * - Deque (Double Ended Queue): Add/remove from both ends
 * 
 * REAL-WORLD EXAMPLE:
 * Bank teller: Customer 1 → Customer 2 → Customer 3
 * First customer served first (Customer 1)
 */

class Queue {
  constructor() {
    this.items = [];
  }

  // Enqueue element
  enqueue(element) {
    this.items.push(element);
  }

  // Dequeue element
  dequeue() {
    if (this.items.length === 0) {
      return undefined;
    }
    return this.items.shift();
  }

  // Get front element
  front() {
    if (this.items.length === 0) {
      return undefined;
    }
    return this.items[0];
  }

  // Get rear element
  rear() {
    if (this.items.length === 0) {
      return undefined;
    }
    return this.items[this.items.length - 1];
  }

  // Check if queue is empty
  isEmpty() {
    return this.items.length === 0;
  }

  // Get size of queue
  size() {
    return this.items.length;
  }

  // Print queue elements
  print() {
    console.log(this.items.toString());
  }

  // Clear the queue
  clear() {
    this.items = [];
  }

  // Convert queue to array
  toArray() {
    return [...this.items];
  }
}

module.exports = Queue;
