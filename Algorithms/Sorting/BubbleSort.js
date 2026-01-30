/**
 * BUBBLE SORT ALGORITHM
 * 
 * THEORY:
 * Repeatedly steps through the list, compares adjacent elements,
 * and swaps them if in wrong order. Like bubbles rising to top.
 * 
 * TIME COMPLEXITY:
 * - Worst/Average: O(n²)
 * - Best: O(n) with optimization (already sorted)
 * 
 * SPACE COMPLEXITY: O(1) - In-place sorting
 * STABLE: Yes (maintains relative order of equal elements)
 * 
 * USE CASES:
 * 1. Educational purposes (easy to understand and implement)
 * 2. Nearly sorted small datasets
 * 3. When stability is critical and memory is limited
 * 4. Detecting if array is already sorted
 * 5. Embedded systems with very small datasets
 * 
 * ADVANTAGES:
 * - Simple to implement and understand
 * - Stable sorting algorithm
 * - In-place (no extra space)
 * - Easy to detect already sorted data
 * - Works with linked lists
 * 
 * DISADVANTAGES:
 * - Very poor performance on large datasets
 * - O(n²) comparisons even for nearly sorted data
 * - Inefficient compared to modern algorithms
 * - Not suitable for real-world applications
 * 
 * REAL-WORLD EXAMPLE:
 * Like a bubble rising in water - smaller elements move up
 * Array: [5,3,8,1,2]
 * Pass 1: [3,5,1,2,8] (8 bubbles to end)
 * Pass 2: [3,1,2,5,8] (5 bubbles to correct position)
 * Pass 3: [1,2,3,5,8] (sorted)
 * 
 * PROBLEM:
 * Sort small datasets, detect if data is already sorted
 */

// Bubble Sort
function bubbleSort(arr) {
  const n = arr.length;
  const result = [...arr];

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (result[j] > result[j + 1]) {
        [result[j], result[j + 1]] = [result[j + 1], result[j]];
      }
    }
  }

  return result;
}

/**
 * Optimized Bubble Sort with early termination
 * Detects if array is already sorted and stops early
 * Best case: O(n) when array is already sorted
 */
function bubbleSortOptimized(arr) {
  const result = [...arr];
  const n = result.length;

  for (let i = 0; i < n; i++) {
    let swapped = false;

    for (let j = 0; j < n - i - 1; j++) {
      if (result[j] > result[j + 1]) {
        [result[j], result[j + 1]] = [result[j + 1], result[j]];
        swapped = true;
      }
    }

    // If no swaps occurred, array is sorted
    if (!swapped) break;
  }

  return result;
}

module.exports = { bubbleSort, bubbleSortOptimized };
