/**
 * QUICK SORT ALGORITHM
 * 
 * THEORY:
 * Divide and conquer algorithm using pivot element.
 * Partitions array around pivot, recursively sorts partitions.
 * 
 * TIME COMPLEXITY:
 * - Average: O(n log n)
 * - Worst: O(n²) - if pivot is always smallest/largest
 * - Best: O(n log n)
 * 
 * SPACE COMPLEXITY: O(log n) - Recursion stack
 * STABLE: No (unless implemented carefully)
 * 
 * USE CASES:
 * 1. General purpose sorting (fastest average)
 * 2. When in-place sorting is preferred
 * 3. Cache-friendly sorting (practical performance)
 * 4. Databases and systems software
 * 5. Embedded systems (limited space)
 * 6. Real-time systems (usually fast)
 * 7. Standard library sort implementations
 * 8. K-th smallest/largest elements
 * 9. Range searching
 * 10. Randomized algorithms
 * 
 * ADVANTAGES:
 * - Fast average case O(n log n)
 * - In-place sorting (O(log n) space)
 * - Cache-friendly
 * - Practical fastest for most data
 * - Parallelizable
 * - Adaptive (good on partially sorted data)
 * 
 * DISADVANTAGES:
 * - O(n²) worst case
 * - Not stable
 * - Bad pivot selection can be problematic
 * - More complex than merge sort
 * - Needs good random pivot selection
 * 
 * OPTIMIZATION STRATEGIES:
 * - Random pivot selection
 * - Median-of-three pivot
 * - Three-way partitioning (handle duplicates)
 * - Hybrid approaches (intro-sort)
 * 
 * REAL-WORLD EXAMPLE:
 * Array: [38, 27, 43, 3, 9, 82, 10]
 * Choose pivot: 43
 * Partition: [38,27,3,9,10] | [43] | [82]
 * Continue recursively until sorted
 * Result: [3, 9, 10, 27, 38, 43, 82]
 */

function quickSort(arr) {
  if (arr.length <= 1) {
    return arr;
  }

  const pivot = arr[Math.floor(arr.length / 2)];
  const left = arr.filter(x => x < pivot);
  const middle = arr.filter(x => x === pivot);
  const right = arr.filter(x => x > pivot);

  return quickSort(left).concat(middle).concat(quickSort(right));
}

/**
 * In-place Quick Sort with O(log n) space
 * More memory efficient than simple version
 */
function quickSortInPlace(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pi = partition(arr, low, high);

    quickSortInPlace(arr, low, pi - 1);
    quickSortInPlace(arr, pi + 1, high);
  }

  return arr;
}

function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;

  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }

  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}

module.exports = { quickSort, quickSortInPlace };
