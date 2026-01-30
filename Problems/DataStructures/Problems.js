// Data Structures Problems and Solutions

/**
 * PROBLEM 1: Stack - Valid Parentheses
 * 
 * PROBLEM STATEMENT:
 * Given a string containing just characters '(', ')', '{', '}', '[' and ']', 
 * determine if the input string is valid.
 * 
 * Valid if:
 * - Open brackets must be closed by same type
 * - Brackets must be closed in correct order
 * 
 * Example: "({[]})" → true, "({[}])" → false
 * 
 * THEORY APPLICATION:
 * Stack is perfect because:
 * - Last opened bracket should be first closed (LIFO)
 * - Check matching pairs in order
 */
function isValidParentheses(s) {
  const stack = [];
  const pairs = { ')': '(', '}': '{', ']': '[' };

  for (let char of s) {
    if (char === '(' || char === '{' || char === '[') {
      stack.push(char);
    } else {
      if (stack.length === 0 || stack.pop() !== pairs[char]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

/**
 * PROBLEM 2: Queue - Print Level Order Traversal
 * 
 * PROBLEM STATEMENT:
 * Given a binary tree, return its level order traversal (BFS).
 * 
 * Example:
 *       3
 *      / \
 *     9  20
 *       /  \
 *      15   7
 * 
 * Output: [[3], [9,20], [15,7]]
 * 
 * THEORY APPLICATION:
 * Queue is ideal for level-order traversal
 * - FIFO ensures we process same-level nodes before next level
 */
function levelOrderTraversal(root) {
  if (!root) return [];

  const result = [];
  const queue = [root];

  while (queue.length > 0) {
    const levelSize = queue.length;
    const currentLevel = [];

    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift();
      currentLevel.push(node.val);

      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }

    result.push(currentLevel);
  }

  return result;
}

/**
 * PROBLEM 3: Linked List - Reverse a Linked List
 * 
 * PROBLEM STATEMENT:
 * Reverse a singly linked list.
 * 
 * Example: 1→2→3→null becomes 3→2→1→null
 * 
 * Constraints:
 * - Do it iteratively and recursively
 * - Space: O(1) iterative, O(n) recursive
 */
function reverseLinkedListIterative(head) {
  let prev = null;
  let current = head;

  while (current) {
    const next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }

  return prev;
}

/**
 * PROBLEM 4: Binary Search Tree - Validate BST
 * 
 * PROBLEM STATEMENT:
 * Given a binary tree, determine if it's a valid BST.
 * 
 * Valid BST:
 * - Left subtree < parent < right subtree
 * - Property holds for ALL nodes
 * 
 * Example:
 *     2
 *    / \
 *   1   3
 * Result: true
 */
function isValidBST(root) {
  function validate(node, min, max) {
    if (!node) return true;
    
    if (node.val <= min || node.val >= max) {
      return false;
    }

    return (
      validate(node.left, min, node.val) &&
      validate(node.right, node.val, max)
    );
  }

  return validate(root, -Infinity, Infinity);
}

/**
 * PROBLEM 5: Graph - Number of Islands
 * 
 * PROBLEM STATEMENT:
 * Given an m x n 2D grid of '1's (land) and '0's (water),
 * count the number of islands.
 * 
 * An island is surrounded by water and formed by connecting
 * adjacent lands horizontally or vertically.
 * 
 * Example:
 * [1,1,0,0,0]
 * [1,1,0,0,0]
 * [0,0,1,0,0]
 * [0,0,0,1,1]
 * 
 * Result: 3 islands
 * 
 * THEORY APPLICATION:
 * Graph DFS/BFS to explore connected components
 */
function numIslands(grid) {
  if (!grid || grid.length === 0) return 0;

  const rows = grid.length;
  const cols = grid[0].length;
  let count = 0;

  function dfs(i, j) {
    if (i < 0 || i >= rows || j < 0 || j >= cols || grid[i][j] === '0') {
      return;
    }

    grid[i][j] = '0'; // Mark as visited

    // Check all 4 directions
    dfs(i + 1, j);
    dfs(i - 1, j);
    dfs(i, j + 1);
    dfs(i, j - 1);
  }

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (grid[i][j] === '1') {
        count++;
        dfs(i, j);
      }
    }
  }

  return count;
}

/**
 * PROBLEM 6: Hash Table - Two Sum
 * 
 * PROBLEM STATEMENT:
 * Given array of integers nums and integer target,
 * return indices of two numbers that add up to target.
 * 
 * Constraints:
 * - Each input has exactly one solution
 * - Can't use same element twice
 * - O(n) time complexity
 * 
 * Example: nums = [2,7,11,15], target = 9
 * Output: [0,1] (because nums[0] + nums[1] = 9)
 * 
 * THEORY APPLICATION:
 * Hash table for O(1) lookup instead of O(n²) brute force
 */
function twoSum(nums, target) {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (map.has(complement)) {
      return [map.get(complement), i];
    }

    map.set(nums[i], i);
  }

  return [];
}

/**
 * PROBLEM 7: Heap - K Largest Elements
 * 
 * PROBLEM STATEMENT:
 * Find the k largest elements in an unsorted array.
 * 
 * Example: arr = [3,2,1,5,6,4], k = 2
 * Output: [6,5] or [5,6]
 * 
 * Approaches:
 * 1. Sort: O(n log n)
 * 2. Min-heap of size k: O(n log k) - BEST
 * 3. Quick-select variant: O(n) average
 */
function findKLargest(nums, k) {
  const minHeap = [];

  for (let num of nums) {
    minHeap.push(num);
    // Keep heap size = k by removing minimum if exceeds
    if (minHeap.length > k) {
      minHeap.sort((a, b) => a - b);
      minHeap.shift();
    }
  }

  return minHeap;
}

module.exports = {
  isValidParentheses,
  levelOrderTraversal,
  reverseLinkedListIterative,
  isValidBST,
  numIslands,
  twoSum,
  findKLargest
};
