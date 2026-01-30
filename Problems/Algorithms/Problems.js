// Algorithm Problems and Solutions

/**
 * SORTING PROBLEMS
 */

/**
 * PROBLEM 1: Merge Sorted Array
 * 
 * PROBLEM STATEMENT:
 * Given two sorted arrays, merge them into one sorted array.
 * Array 1: [1, 3, 5]
 * Array 2: [2, 4, 6]
 * Result: [1, 2, 3, 4, 5, 6]
 * 
 * CONCEPT: Merge operation from Merge Sort
 * TIME: O(n + m), SPACE: O(n + m)
 * 
 * USE CASE: Merging sorted streams, external sorting
 */
function mergeSortedArrays(arr1, arr2) {
  const result = [];
  let i = 0, j = 0;

  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] <= arr2[j]) {
      result.push(arr1[i++]);
    } else {
      result.push(arr2[j++]);
    }
  }

  return result.concat(arr1.slice(i)).concat(arr2.slice(j));
}

/**
 * PROBLEM 2: Find K-th Smallest Element
 * 
 * PROBLEM STATEMENT:
 * Find the k-th smallest element in unsorted array.
 * arr = [3,2,1,5,6,4], k = 2 → 2
 * 
 * APPROACHES:
 * 1. Sort: O(n log n)
 * 2. Min-Heap: O(n log k)
 * 3. Quick-Select: O(n) average - BEST
 * 
 * USE CASE: Selection problems, streaming data
 */
function findKthSmallest(arr, k) {
  function quickSelect(left, right, kIndex) {
    if (left === right) return arr[left];

    const pivotIndex = partition(left, right);

    if (kIndex === pivotIndex) {
      return arr[kIndex];
    } else if (kIndex < pivotIndex) {
      return quickSelect(left, pivotIndex - 1, kIndex);
    } else {
      return quickSelect(pivotIndex + 1, right, kIndex);
    }
  }

  function partition(left, right) {
    const pivot = arr[right];
    let i = left;

    for (let j = left; j < right; j++) {
      if (arr[j] < pivot) {
        [arr[i], arr[j]] = [arr[j], arr[i]];
        i++;
      }
    }

    [arr[i], arr[right]] = [arr[right], arr[i]];
    return i;
  }

  return quickSelect(0, arr.length - 1, k - 1);
}

/**
 * SEARCHING PROBLEMS
 */

/**
 * PROBLEM 3: Search in Rotated Sorted Array
 * 
 * PROBLEM STATEMENT:
 * Search for target in rotated sorted array.
 * arr = [4,5,6,7,0,1,2], target = 0 → 4
 * 
 * CONCEPT: Binary Search variant
 * TIME: O(log n), SPACE: O(1)
 * 
 * USE CASE: Rotated data, circular arrays
 */
function searchRotatedArray(arr, target) {
  let left = 0, right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid;
    }

    // Determine which side is sorted
    if (arr[left] <= arr[mid]) {
      // Left side is sorted
      if (arr[left] <= target && target < arr[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      // Right side is sorted
      if (arr[mid] < target && target <= arr[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }

  return -1;
}

/**
 * DYNAMIC PROGRAMMING PROBLEMS
 */

/**
 * PROBLEM 4: Minimum Path Sum
 * 
 * PROBLEM STATEMENT:
 * Find path from top-left to bottom-right in grid
 * that minimizes sum. Can only move right or down.
 * 
 * [[1,3,1],
 *  [1,5,1],
 *  [4,2,1]]
 * Result: 1→3→1→1→1 = 7
 * 
 * CONCEPT: 2D DP, similar to Knapsack
 * TIME: O(m*n), SPACE: O(m*n) or O(n) optimized
 * 
 * USE CASE: Path optimization, navigation
 */
function minPathSum(grid) {
  const m = grid.length, n = grid[0].length;
  const dp = Array(m).fill(0).map(() => Array(n).fill(0));

  dp[0][0] = grid[0][0];

  // Fill first row
  for (let j = 1; j < n; j++) {
    dp[0][j] = dp[0][j - 1] + grid[0][j];
  }

  // Fill first column
  for (let i = 1; i < m; i++) {
    dp[i][0] = dp[i - 1][0] + grid[i][0];
  }

  // Fill rest of grid
  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      dp[i][j] = Math.min(dp[i - 1][j], dp[i][j - 1]) + grid[i][j];
    }
  }

  return dp[m - 1][n - 1];
}

/**
 * PROBLEM 5: Word Break
 * 
 * PROBLEM STATEMENT:
 * Can string be segmented into words from dictionary?
 * s = "applepenapple", wordDict = ["apple","pen"]
 * Result: true (apple + pen + apple)
 * 
 * CONCEPT: DP, substring matching
 * TIME: O(n²), SPACE: O(n)
 * 
 * USE CASE: Text parsing, language processing
 */
function wordBreak(s, wordDict) {
  const set = new Set(wordDict);
  const dp = new Array(s.length + 1).fill(false);
  dp[0] = true;

  for (let i = 1; i <= s.length; i++) {
    for (let j = 0; j < i; j++) {
      if (dp[j] && set.has(s.substring(j, i))) {
        dp[i] = true;
        break;
      }
    }
  }

  return dp[s.length];
}

/**
 * GRAPH PROBLEMS
 */

/**
 * PROBLEM 6: Clone Graph
 * 
 * PROBLEM STATEMENT:
 * Create a deep clone of undirected graph.
 * 
 * CONCEPT: Graph DFS/BFS with mapping
 * TIME: O(V+E), SPACE: O(V)
 * 
 * USE CASE: Graph serialization, caching
 */
function cloneGraph(node) {
  if (!node) return null;

  const map = new Map();

  function dfs(original) {
    if (map.has(original)) {
      return map.get(original);
    }

    const clone = { val: original.val, neighbors: [] };
    map.set(original, clone);

    for (let neighbor of original.neighbors) {
      clone.neighbors.push(dfs(neighbor));
    }

    return clone;
  }

  return dfs(node);
}

/**
 * PROBLEM 7: Course Schedule (Topological Sort)
 * 
 * PROBLEM STATEMENT:
 * Can all courses be finished given prerequisites?
 * numCourses = 2, prerequisites = [[1,0]]
 * Can take course 1 then 0? Result: true
 * 
 * CONCEPT: Topological sort, cycle detection
 * TIME: O(V+E), SPACE: O(V+E)
 * 
 * USE CASE: Task scheduling, dependency resolution
 */
function canFinishCourses(numCourses, prerequisites) {
  const inDegree = new Array(numCourses).fill(0);
  const graph = Array.from({ length: numCourses }, () => []);

  // Build graph
  for (let [course, prereq] of prerequisites) {
    graph[prereq].push(course);
    inDegree[course]++;
  }

  const queue = [];
  for (let i = 0; i < numCourses; i++) {
    if (inDegree[i] === 0) {
      queue.push(i);
    }
  }

  let count = 0;
  while (queue.length > 0) {
    const course = queue.shift();
    count++;

    for (let next of graph[course]) {
      inDegree[next]--;
      if (inDegree[next] === 0) {
        queue.push(next);
      }
    }
  }

  return count === numCourses;
}

/**
 * PROBLEM 8: Network Delay Time
 * 
 * PROBLEM STATEMENT:
 * Time for signal from node k to reach all nodes.
 * times = [[1,2,1],[2,3,2],[1,3,4]], n = 3, k = 1
 * Result: 4 (1→2→3)
 * 
 * CONCEPT: Dijkstra's shortest path algorithm
 * TIME: O((V+E)log V), SPACE: O(V)
 * 
 * USE CASE: Network analysis, dependency timing
 */
function networkDelayTime(times, n, k) {
  const graph = {};
  for (let i = 1; i <= n; i++) {
    graph[i] = [];
  }

  for (let [from, to, time] of times) {
    graph[from].push([to, time]);
  }

  const dist = new Array(n + 1).fill(Infinity);
  dist[k] = 0;

  const pq = [[0, k]]; // [distance, node]

  while (pq.length > 0) {
    pq.sort((a, b) => a[0] - b[0]);
    const [d, node] = pq.shift();

    if (d > dist[node]) continue;

    for (let [next, time] of graph[node]) {
      if (dist[node] + time < dist[next]) {
        dist[next] = dist[node] + time;
        pq.push([dist[next], next]);
      }
    }
  }

  const result = Math.max(...dist.slice(1));
  return result === Infinity ? -1 : result;
}

/**
 * STRING PROBLEMS
 */

/**
 * PROBLEM 9: Longest Substring Without Repeating Characters
 * 
 * PROBLEM STATEMENT:
 * Find length of longest substring without repeating chars.
 * s = "abcabcbb" → 3 ("abc")
 * 
 * CONCEPT: Sliding window with hash map
 * TIME: O(n), SPACE: O(min(n, charset))
 * 
 * USE CASE: String analysis, data validation
 */
function lengthOfLongestSubstring(s) {
  const charMap = new Map();
  let maxLength = 0;
  let left = 0;

  for (let right = 0; right < s.length; right++) {
    if (charMap.has(s[right])) {
      left = Math.max(left, charMap.get(s[right]) + 1);
    }

    charMap.set(s[right], right);
    maxLength = Math.max(maxLength, right - left + 1);
  }

  return maxLength;
}

/**
 * PROBLEM 10: Regular Expression Matching
 * 
 * PROBLEM STATEMENT:
 * Match string with regex pattern ('.' matches any, '*' matches 0 or more)
 * s = "aa", p = "a" → false
 * s = "aa", p = "a*" → true
 * 
 * CONCEPT: Dynamic programming on string matching
 * TIME: O(m*n), SPACE: O(m*n)
 * 
 * USE CASE: Pattern matching, validation
 */
function isMatch(s, p) {
  const m = s.length, n = p.length;
  const dp = Array(m + 1).fill(false).map(() => Array(n + 1).fill(false));

  dp[0][0] = true;

  // Handle patterns like a*, a*b*, a*b*c*
  for (let j = 1; j <= n; j++) {
    if (p[j - 1] === '*') {
      dp[0][j] = dp[0][j - 2];
    }
  }

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (p[j - 1] === '*') {
        dp[i][j] = dp[i][j - 2];
        if (p[j - 2] === '.' || p[j - 2] === s[i - 1]) {
          dp[i][j] = dp[i][j] || dp[i - 1][j];
        }
      } else {
        dp[i][j] = (p[j - 1] === '.' || p[j - 1] === s[i - 1]) && dp[i - 1][j - 1];
      }
    }
  }

  return dp[m][n];
}

module.exports = {
  mergeSortedArrays,
  findKthSmallest,
  searchRotatedArray,
  minPathSum,
  wordBreak,
  cloneGraph,
  canFinishCourses,
  networkDelayTime,
  lengthOfLongestSubstring,
  isMatch
};
