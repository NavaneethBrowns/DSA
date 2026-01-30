/**
 * STACK DATA STRUCTURE (LIFO - Last In First Out)
 * 
 * THEORY:
 * Linear data structure where elements are added and removed
 * from the same end (top). Last element added is first removed.
 * 
 * Operations:
 * - Push: Add element to top - O(1)
 * - Pop: Remove element from top - O(1)
 * - Peek: View top element - O(1)
 * - isEmpty: Check if empty - O(1)
 * 
 * SPACE COMPLEXITY: O(n)
 * 
 * USE CASES:
 * 1. Function Call Stack (Runtime execution)
 * 2. Undo/Redo (Text editors, design tools)
 * 3. Expression Evaluation (Converting infix to postfix)
 * 4. Backtracking (Maze solving, N-Queens)
 * 5. Balanced Parentheses Checking
 * 6. DFS (Depth First Search)
 * 7. Browser History (Back button)
 * 8. Tower of Hanoi
 * 9. Decimal to Binary Conversion
 * 10. Reverse a String
 * 
 * REAL-WORLD EXAMPLE:
 * Browser history: [google] → [github] → [stackoverflow]
 * Pressing back: [stackoverflow] → [github] → [google]
 */

class Stack {
  constructor() {
    this.items = [];
  }

  // Push element to stack
  push(element) {
    this.items.push(element);
  }

  // Pop element from stack
  pop() {
    if (this.items.length === 0) {
      return undefined;
    }
    return this.items.pop();
  }

  // Peek the top element
  peek() {
    if (this.items.length === 0) {
      return undefined;
    }
    return this.items[this.items.length - 1];
  }

  // Check if stack is empty
  isEmpty() {
    return this.items.length === 0;
  }

  // Get size of stack
  size() {
    return this.items.length;
  }

  // Print stack elements
  print() {
    console.log(this.items.toString());
  }

  // Clear the stack
  clear() {
    this.items = [];
  }

  // Convert stack to array
  toArray() {
    return [...this.items];
  }
}

module.exports = Stack;
