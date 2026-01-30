/**
 * BINARY SEARCH ALGORITHM
 * 
 * THEORY:
 * Eliminates half of remaining elements with each comparison.
 * Works on SORTED arrays only.
 * Divides search space in half each iteration (Divide and Conquer).
 * 
 * TIME COMPLEXITY: O(log n)
 * SPACE COMPLEXITY: O(1) iterative, O(log n) recursive
 * 
 * PREREQUISITES: Array must be sorted
 * 
 * VARIANTS:
 * 1. Standard: Find exact element
 * 2. Lower Bound: First element ≥ target
 * 3. Upper Bound: First element > target
 * 4. Leftmost/Rightmost: First/last occurrence
 * 
 * USE CASES:
 * 1. Sorted arrays/lists
 * 2. Finding boundaries (lower bound, upper bound)
 * 3. First/last occurrence
 * 4. Range queries
 * 5. Database indexing (B-trees)
 * 6. Library searches (Sorted catalog)
 * 7. Game development (Damage ranges)
 * 8. Machine learning (Hyperparameter tuning)
 * 9. Competitive programming (Very common)
 * 10. Testing (Bisect testing for bugs)
 * 
 * ADVANTAGES:
 * - Very fast: O(log n)
 * - Simple implementation
 * - Minimal space: O(1)
 * - Deterministic performance
 * - No worst case issues (unlike quick sort)
 * 
 * DISADVANTAGES:
 * - Only works on sorted data
 * - Array must support random access
 * - Insertion/deletion expensive in sorted arrays
 * - Requires pre-sorting
 * 
 * REAL-WORLD EXAMPLE:
 * Dictionary lookup: Open to middle, too high/low, adjust range
 * Array: [1, 3, 5, 7, 9, 11, 13, 15], Target: 7
 * Check 7 (mid), found at index 3
 * 
 * COMMON MISTAKES:
 * - Using on unsorted arrays
 * - Integer overflow: mid = left + (right - left) / 2
 * - Off-by-one errors in boundaries
 * - Infinite loops with bad condition
 * 
 * PROBLEM:
 * Find first occurrence ≥ target value (lower bound)
 */

function binarySearchIterative(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1; // Not found
}

function binarySearchRecursive(arr, target, left = 0, right = arr.length - 1) {
  if (left > right) {
    return -1; // Not found
  }

  const mid = Math.floor((left + right) / 2);

  if (arr[mid] === target) {
    return mid;
  } else if (arr[mid] < target) {
    return binarySearchRecursive(arr, target, mid + 1, right);
  } else {
    return binarySearchRecursive(arr, target, left, mid - 1);
  }
}

module.exports = { binarySearchIterative, binarySearchRecursive };
