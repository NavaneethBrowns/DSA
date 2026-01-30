/**
 * BINARY SEARCH TREE (BST) DATA STRUCTURE
 * 
 * THEORY:
 * A binary tree with ordering property:
 * - Left subtree nodes < parent node
 * - Right subtree nodes > parent node
 * - No duplicate values
 * - Enables binary search on tree
 * 
 * TIME COMPLEXITIES (Average):
 * - Search: O(log n)
 * - Insertion: O(log n)
 * - Deletion: O(log n)
 * - Traversal: O(n)
 * 
 * WORST CASE: O(n) if tree is skewed (like linked list)
 * SPACE COMPLEXITY: O(n)
 * 
 * USE CASES:
 * 1. Database Indexing (Fast data retrieval)
 * 2. File Systems (Directory structures)
 * 3. AutoComplete (Prefix searching)
 * 4. Symbol Tables (Compiler design)
 * 5. Expression Trees (Mathematical expressions)
 * 6. Balanced BSTs - AVL, Red-Black (Guarantees O(log n))
 * 7. Priority Queues with Heap property
 * 8. Range Queries (Find elements in range)
 * 9. Spell Checking
 * 10. Banking Systems (Account lookups)
 * 
 * TRAVERSAL METHODS:
 * - Inorder (L,R,R): Gives sorted sequence
 * - Preorder (R,L,R): Copy tree, evaluate expressions
 * - Postorder (L,R,R): Delete tree, evaluate postfix
 * - Level-order: Breadth-First, node by node level
 * 
 * ADVANTAGES:
 * - Faster than linked list (O(log n) vs O(n))
 * - Sorted structure
 * - Efficient range queries
 * 
 * DISADVANTAGES:
 * - Can become skewed (unbalanced)
 * - More complex implementation
 * - Extra memory for pointers
 */

class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BinarySearchTree {
  constructor() {
    this.root = null;
  }

  // Insert value into BST
  insert(value) {
    const newNode = new Node(value);

    if (this.root === null) {
      this.root = newNode;
      return this;
    }

    let current = this.root;
    while (true) {
      if (value === current.value) return undefined; // Duplicate values not allowed

      if (value < current.value) {
        if (current.left === null) {
          current.left = newNode;
          return this;
        }
        current = current.left;
      } else {
        if (current.right === null) {
          current.right = newNode;
          return this;
        }
        current = current.right;
      }
    }
  }

  // Search for value in BST
  search(value) {
    let current = this.root;

    while (current) {
      if (value === current.value) {
        return true;
      }

      if (value < current.value) {
        current = current.left;
      } else {
        current = current.right;
      }
    }

    return false;
  }

  // Find minimum value
  findMin(node = this.root) {
    if (node === null) return null;

    while (node.left !== null) {
      node = node.left;
    }

    return node.value;
  }

  // Find maximum value
  findMax(node = this.root) {
    if (node === null) return null;

    while (node.right !== null) {
      node = node.right;
    }

    return node.value;
  }

  // Remove value from BST
  remove(value) {
    this.root = this._removeNode(this.root, value);
  }

  _removeNode(node, value) {
    if (node === null) {
      return null;
    }

    if (value < node.value) {
      node.left = this._removeNode(node.left, value);
      return node;
    } else if (value > node.value) {
      node.right = this._removeNode(node.right, value);
      return node;
    } else {
      // Node to remove found

      // Case 1: Node is leaf
      if (node.left === null && node.right === null) {
        return null;
      }

      // Case 2: Node has one child
      if (node.left === null) {
        return node.right;
      }
      if (node.right === null) {
        return node.left;
      }

      // Case 3: Node has two children
      const minRight = this.findMin(node.right);
      node.value = minRight;
      node.right = this._removeNode(node.right, minRight);
      return node;
    }
  }

  // Inorder traversal (Left, Root, Right)
  inorder(node = this.root, result = []) {
    if (node !== null) {
      this.inorder(node.left, result);
      result.push(node.value);
      this.inorder(node.right, result);
    }
    return result;
  }

  // Preorder traversal (Root, Left, Right)
  preorder(node = this.root, result = []) {
    if (node !== null) {
      result.push(node.value);
      this.preorder(node.left, result);
      this.preorder(node.right, result);
    }
    return result;
  }

  // Postorder traversal (Left, Right, Root)
  postorder(node = this.root, result = []) {
    if (node !== null) {
      this.postorder(node.left, result);
      this.postorder(node.right, result);
      result.push(node.value);
    }
    return result;
  }

  // Level order traversal (BFS)
  levelorder() {
    if (this.root === null) return [];

    const result = [];
    const queue = [this.root];

    while (queue.length > 0) {
      const node = queue.shift();
      result.push(node.value);

      if (node.left !== null) {
        queue.push(node.left);
      }
      if (node.right !== null) {
        queue.push(node.right);
      }
    }

    return result;
  }

  // Get height of tree
  height(node = this.root) {
    if (node === null) return -1;
    return 1 + Math.max(this.height(node.left), this.height(node.right));
  }

  // Check if tree is balanced
  isBalanced(node = this.root) {
    if (node === null) return true;

    const leftHeight = this.height(node.left);
    const rightHeight = this.height(node.right);

    if (Math.abs(leftHeight - rightHeight) > 1) {
      return false;
    }

    return this.isBalanced(node.left) && this.isBalanced(node.right);
  }
}

module.exports = BinarySearchTree;
