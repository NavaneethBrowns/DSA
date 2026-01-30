/**
 * LINKED LIST DATA STRUCTURE
 * 
 * THEORY:
 * Linear data structure with elements stored in nodes
 * Each node contains data and reference to next node
 * Enables dynamic memory allocation
 * 
 * TIME COMPLEXITIES:
 * - Access: O(n)
 * - Search: O(n)
 * - Insertion: O(1) - if position known
 * - Deletion: O(1) - if position known
 * 
 * SPACE COMPLEXITY: O(n)
 * 
 * USE CASES:
 * 1. Browser History (Back/Forward)
 * 2. Music Playlist Navigation
 * 3. Undo/Redo Functionality
 * 4. Memory Management (Free Blocks)
 * 5. Polynomial Representation
 * 6. LRU Cache Implementation
 * 7. Social Media Feeds
 * 
 * ADVANTAGES:
 * - Dynamic sizing (no fixed capacity)
 * - Efficient insertion/deletion at known positions
 * - No memory waste
 * 
 * DISADVANTAGES:
 * - Slow random access (must traverse)
 * - Extra memory for pointers
 * - Cache-unfriendly
 */

class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  // Add node at the beginning
  prepend(data) {
    const node = new Node(data);
    if (this.head === null) {
      this.head = node;
      this.tail = node;
    } else {
      node.next = this.head;
      this.head = node;
    }
    this.size++;
  }

  // Add node at the end
  append(data) {
    const node = new Node(data);
    if (this.head === null) {
      this.head = node;
      this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }
    this.size++;
  }

  // Insert at specific index
  insertAt(data, index) {
    if (index < 0 || index > this.size) {
      return false;
    }

    const node = new Node(data);

    if (index === 0) {
      node.next = this.head;
      this.head = node;
      if (this.tail === null) {
        this.tail = node;
      }
    } else {
      let prev, current;
      let count = 0;
      current = this.head;
      prev = current;

      while (count < index) {
        prev = current;
        current = current.next;
        count++;
      }

      node.next = current;
      prev.next = node;

      if (node.next === null) {
        this.tail = node;
      }
    }
    this.size++;
    return true;
  }

  // Remove node at specific index
  removeAt(index) {
    if (index < 0 || index >= this.size) {
      return null;
    }

    let current = this.head;

    if (index === 0) {
      this.head = current.next;
    } else {
      let prev;
      let count = 0;

      while (count < index) {
        prev = current;
        current = current.next;
        count++;
      }

      prev.next = current.next;

      if (prev.next === null) {
        this.tail = prev;
      }
    }

    this.size--;
    return current.data;
  }

  // Remove specific value
  remove(data) {
    if (this.head === null) return null;

    if (this.head.data === data) {
      this.head = this.head.next;
      this.size--;
      if (this.size === 0) {
        this.tail = null;
      }
      return data;
    }

    let current = this.head;
    let prev = null;

    while (current) {
      if (current.data === data) {
        prev.next = current.next;
        if (prev.next === null) {
          this.tail = prev;
        }
        this.size--;
        return data;
      }
      prev = current;
      current = current.next;
    }

    return null;
  }

  // Reverse the linked list
  reverse() {
    let current = this.head;
    let prev = null;
    let next = null;

    while (current) {
      next = current.next;
      current.next = prev;
      prev = current;
      current = next;
    }

    this.tail = this.head;
    this.head = prev;
  }

  // Clear the list
  clear() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  // Print the list
  print() {
    let current = this.head;
    let result = '';

    while (current) {
      result += current.data + ' -> ';
      current = current.next;
    }

    result += 'null';
    console.log(result);
  }

  // Get size
  getSize() {
    return this.size;
  }

  // Check if empty
  isEmpty() {
    return this.size === 0;
  }
}

module.exports = LinkedList;
