/**
 * MERGE SORT ALGORITHM
 * 
 * THEORY:
 * Divide and conquer algorithm that divides array in half,
 * recursively sorts both halves, then merges the sorted arrays.
 * 
 * TIME COMPLEXITY:
 * - All cases: O(n log n) - GUARANTEED
 * - Because: log n divisions × n merges each
 * 
 * SPACE COMPLEXITY: O(n) - Requires temporary arrays
 * STABLE: Yes - Maintains order of equal elements
 * 
 * USE CASES:
 * 1. Large datasets where O(n log n) is GUARANTEED needed
 * 2. External sorting (disk/memory based)
 * 3. When stability is critical
 * 4. Linked list sorting (no random access)
 * 5. Sorting with memory constraints (predictable space)
 * 6. Database sorting operations
 * 7. Counting inversions (merge sort variant)
 * 8. Video rendering (timeline merging)
 * 9. Data analysis and reporting
 * 10. Merging sorted streams
 * 
 * ADVANTAGES:
 * - Guaranteed O(n log n) performance
 * - Stable sorting
 * - Predictable performance
 * - Works well with linked lists
 * - Cache-efficient for arrays
 * - Parallelizable
 * 
 * DISADVANTAGES:
 * - Requires O(n) extra space
 * - Slower than Quick Sort for random data
 * - Not in-place
 * - Overhead of creating temporary arrays
 * 
 * REAL-WORLD EXAMPLE:
 * Array: [38, 27, 43, 3, 9, 82, 10]
 * Divide: [38,27,43,3] | [9,82,10]
 * Further divide: [38,27] | [43,3] | [9,82] | [10]
 * Individual: [38] | [27] | [43] | [3] | [9] | [82] | [10]
 * Merge: [27,38] | [3,43] | [9,82] | [10]
 * Final: [3, 9, 10, 27, 38, 43, 82]
 */

function mergeSort(arr) {
  if (arr.length <= 1) {
    return arr;
  }

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let leftIndex = 0;
  let rightIndex = 0;

  while (leftIndex < left.length && rightIndex < right.length) {
    if (left[leftIndex] <= right[rightIndex]) {
      result.push(left[leftIndex]);
      leftIndex++;
    } else {
      result.push(right[rightIndex]);
      rightIndex++;
    }
  }

  return result.concat(left.slice(leftIndex)).concat(right.slice(rightIndex));
}

module.exports = mergeSort;
