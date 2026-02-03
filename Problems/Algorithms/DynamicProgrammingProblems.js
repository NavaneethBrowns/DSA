/**
 * ============================================================================
 * DYNAMIC PROGRAMMING PROBLEMS - COMPREHENSIVE EDITION
 * ============================================================================
 * 
 * 🎯 DP PATTERN RECOGNITION:
 * - "Maximum/Minimum" → Optimization problem
 * - "Count number of ways" → Combinatorics
 * - "Is it possible?" → Boolean DP
 * - "All possible" → Backtracking, not DP
 * - Overlapping subproblems + Optimal substructure = DP
 * 
 * 🎯 DP APPROACH FRAMEWORK:
 * 1. Define state: What does dp[i] represent?
 * 2. Find recurrence relation: How to compute dp[i] from previous states?
 * 3. Base cases: What are the simplest cases?
 * 4. Order of computation: Bottom-up or top-down?
 * 5. Space optimization: Can we reduce dimensions?
 */

// ============================================================================
// 1D DP PROBLEMS
// ============================================================================

// PROBLEM 1: Climbing Stairs
/**
 * Climb stairs with 1 or 2 steps at a time. Count ways to reach top.
 * 
 * 🤔 HOW TO THINK:
 * 1. To reach step n, you came from step n-1 or n-2
 * 2. ways(n) = ways(n-1) + ways(n-2)
 * 3. Wait, this is Fibonacci!
 * 4. Base: ways(1) = 1, ways(2) = 2
 * 5. Classic DP introduction problem
 * 
 * 🎯 RECOGNITION: "Count ways" with choices → DP
 */

function climbStairs(n) {
    if (n <= 2) return n;
    
    let prev2 = 1, prev1 = 2;
    
    for (let i = 3; i <= n; i++) {
        let current = prev1 + prev2;
        prev2 = prev1;
        prev1 = current;
    }
    
    return prev1;
}
// Time: O(n), Space: O(1)

// PROBLEM 2: House Robber
/**
 * Rob houses in a row, but can't rob adjacent houses. Maximum amount?
 * 
 * 🤔 HOW TO THINK:
 * 1. For each house: Rob it or skip it
 * 2. If rob house i: Can't rob i-1, so dp[i] = nums[i] + dp[i-2]
 * 3. If skip house i: dp[i] = dp[i-1]
 * 4. Take maximum: dp[i] = max(dp[i-1], nums[i] + dp[i-2])
 * 5. State: Maximum amount robbed up to house i
 * 
 * 🎯 RECOGNITION: "Can't take adjacent" → DP with skip/take pattern
 */

function rob(nums) {
    if (nums.length === 0) return 0;
    if (nums.length === 1) return nums[0];
    
    let prev2 = 0, prev1 = 0;
    
    for (let num of nums) {
        let current = Math.max(prev1, prev2 + num);
        prev2 = prev1;
        prev1 = current;
    }
    
    return prev1;
}
// Time: O(n), Space: O(1)

// PROBLEM 3: House Robber II (Circular)
/**
 * Houses are in a circle (first and last are adjacent).
 * 
 * 🤔 HOW TO THINK:
 * 1. Can't rob both first and last house
 * 2. Two cases: Rob houses [0...n-2] or [1...n-1]
 * 3. Run House Robber I on both ranges
 * 4. Take maximum
 * 
 * 🎯 RECOGNITION: Circular constraint → Split into cases
 */

function rob2(nums) {
    if (nums.length === 1) return nums[0];
    
    function robLinear(start, end) {
        let prev2 = 0, prev1 = 0;
        for (let i = start; i <= end; i++) {
            let current = Math.max(prev1, prev2 + nums[i]);
            prev2 = prev1;
            prev1 = current;
        }
        return prev1;
    }
    
    return Math.max(robLinear(0, nums.length - 2), robLinear(1, nums.length - 1));
}
// Time: O(n), Space: O(1)

// PROBLEM 4: Decode Ways
/**
 * Decode numeric string where 1='A', 2='B', ..., 26='Z'. Count ways.
 * Input: "226" → Output: 3 (BZ, VF, BBF)
 * 
 * 🤔 HOW TO THINK:
 * 1. At each position, can decode 1 digit or 2 digits
 * 2. Ways(i) = ways from decoding s[i] + ways from decoding s[i-1:i]
 * 3. Check validity: Single digit 1-9, two digits 10-26
 * 4. Similar to climbing stairs with validation
 * 
 * 🎯 RECOGNITION: "Decode" or "partition string" → DP with choices
 */

function numDecodings(s) {
    if (s[0] === '0') return 0;
    
    let n = s.length;
    let prev2 = 1, prev1 = 1;
    
    for (let i = 1; i < n; i++) {
        let current = 0;
        
        // Single digit
        if (s[i] !== '0') {
            current += prev1;
        }
        
        // Two digits
        let twoDigit = parseInt(s.substring(i - 1, i + 1));
        if (twoDigit >= 10 && twoDigit <= 26) {
            current += prev2;
        }
        
        prev2 = prev1;
        prev1 = current;
    }
    
    return prev1;
}
// Time: O(n), Space: O(1)

// PROBLEM 5: Word Break
/**
 * Check if string can be segmented into dictionary words.
 * 
 * 🤔 HOW TO THINK:
 * 1. Can we segment s[0...i]?
 * 2. dp[i] = true if we can segment s[0...i-1]
 * 3. dp[i] = true if exists j where dp[j] && s[j...i-1] in dict
 * 4. Try all possible last words
 * 
 * 🎯 RECOGNITION: "Can partition" string → DP with substring checks
 */

function wordBreak(s, wordDict) {
    const words = new Set(wordDict);
    const dp = new Array(s.length + 1).fill(false);
    dp[0] = true;  // Empty string
    
    for (let i = 1; i <= s.length; i++) {
        for (let j = 0; j < i; j++) {
            if (dp[j] && words.has(s.substring(j, i))) {
                dp[i] = true;
                break;
            }
        }
    }
    
    return dp[s.length];
}
// Time: O(n²*m) where m is avg word length, Space: O(n)

// PROBLEM 6: Longest Increasing Subsequence
/**
 * Find length of longest strictly increasing subsequence.
 * 
 * 🤔 HOW TO THINK:
 * 1. dp[i] = length of LIS ending at index i
 * 2. For each i, check all j < i
 * 3. If nums[j] < nums[i], we can extend LIS ending at j
 * 4. dp[i] = max(dp[j] + 1) for all valid j
 * 5. Answer: max of all dp[i]
 * 
 * 🎯 RECOGNITION: "Longest subsequence" with property → DP with nested loop
 */

// Solution 1: O(n²) DP
function lengthOfLIS(nums) {
    if (nums.length === 0) return 0;
    
    const dp = new Array(nums.length).fill(1);
    
    for (let i = 1; i < nums.length; i++) {
        for (let j = 0; j < i; j++) {
            if (nums[j] < nums[i]) {
                dp[i] = Math.max(dp[i], dp[j] + 1);
            }
        }
    }
    
    return Math.max(...dp);
}
// Time: O(n²), Space: O(n)

// Solution 2: O(n log n) with Binary Search
function lengthOfLIS_optimized(nums) {
    const tails = [];  // tails[i] = smallest tail of LIS of length i+1
    
    for (let num of nums) {
        let left = 0, right = tails.length;
        
        // Binary search for position
        while (left < right) {
            let mid = Math.floor((left + right) / 2);
            if (tails[mid] < num) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        
        if (left === tails.length) {
            tails.push(num);
        } else {
            tails[left] = num;
        }
    }
    
    return tails.length;
}
// Time: O(n log n), Space: O(n)

// ============================================================================
// 2D DP PROBLEMS
// ============================================================================

// PROBLEM 7: Unique Paths
/**
 * Count paths from top-left to bottom-right (only right or down).
 * 
 * 🤔 HOW TO THINK:
 * 1. To reach (i,j), must come from (i-1,j) or (i,j-1)
 * 2. dp[i][j] = dp[i-1][j] + dp[i][j-1]
 * 3. Base: dp[0][j] = 1, dp[i][0] = 1 (one way along edges)
 * 4. Classic 2D DP grid problem
 * 
 * 🎯 RECOGNITION: "Count paths" in grid → 2D DP
 */

function uniquePaths(m, n) {
    const dp = Array(m).fill(0).map(() => Array(n).fill(1));
    
    for (let i = 1; i < m; i++) {
        for (let j = 1; j < n; j++) {
            dp[i][j] = dp[i-1][j] + dp[i][j-1];
        }
    }
    
    return dp[m-1][n-1];
}
// Time: O(m*n), Space: O(m*n), can optimize to O(n)

// PROBLEM 8: Minimum Path Sum
/**
 * Find path from top-left to bottom-right with minimum sum.
 * 
 * 🤔 HOW TO THINK:
 * 1. Similar to unique paths, but minimize sum
 * 2. dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1])
 * 3. Choose path with smaller sum
 * 
 * 🎯 RECOGNITION: "Minimum sum path" in grid → 2D DP with min
 */

function minPathSum(grid) {
    const m = grid.length, n = grid[0].length;
    const dp = Array(m).fill(0).map(() => Array(n).fill(0));
    
    dp[0][0] = grid[0][0];
    
    // First column
    for (let i = 1; i < m; i++) {
        dp[i][0] = dp[i-1][0] + grid[i][0];
    }
    
    // First row
    for (let j = 1; j < n; j++) {
        dp[0][j] = dp[0][j-1] + grid[0][j];
    }
    
    // Rest of grid
    for (let i = 1; i < m; i++) {
        for (let j = 1; j < n; j++) {
            dp[i][j] = grid[i][j] + Math.min(dp[i-1][j], dp[i][j-1]);
        }
    }
    
    return dp[m-1][n-1];
}
// Time: O(m*n), Space: O(m*n)

// PROBLEM 9: Longest Common Subsequence
/**
 * Find length of longest common subsequence of two strings.
 * 
 * 🤔 HOW TO THINK:
 * 1. dp[i][j] = LCS length of s1[0...i-1] and s2[0...j-1]
 * 2. If s1[i-1] == s2[j-1]: dp[i][j] = dp[i-1][j-1] + 1
 * 3. Else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])
 * 4. Classic 2-string DP pattern
 * 
 * 🎯 RECOGNITION: "Common subsequence" → 2D DP comparing characters
 */

function longestCommonSubsequence(text1, text2) {
    const m = text1.length, n = text2.length;
    const dp = Array(m + 1).fill(0).map(() => Array(n + 1).fill(0));
    
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (text1[i-1] === text2[j-1]) {
                dp[i][j] = dp[i-1][j-1] + 1;
            } else {
                dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
            }
        }
    }
    
    return dp[m][n];
}
// Time: O(m*n), Space: O(m*n)

// PROBLEM 10: Edit Distance (Levenshtein Distance)
/**
 * Minimum operations to convert word1 to word2.
 * Operations: Insert, delete, replace.
 * 
 * 🤔 HOW TO THINK:
 * 1. dp[i][j] = min operations to convert word1[0...i-1] to word2[0...j-1]
 * 2. If chars match: dp[i][j] = dp[i-1][j-1]
 * 3. Else: min of:
 *    - Insert: dp[i][j-1] + 1
 *    - Delete: dp[i-1][j] + 1
 *    - Replace: dp[i-1][j-1] + 1
 * 
 * 🎯 RECOGNITION: "Transform string" with operations → Edit distance DP
 */

function minDistance(word1, word2) {
    const m = word1.length, n = word2.length;
    const dp = Array(m + 1).fill(0).map(() => Array(n + 1).fill(0));
    
    // Base cases
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (word1[i-1] === word2[j-1]) {
                dp[i][j] = dp[i-1][j-1];
            } else {
                dp[i][j] = Math.min(
                    dp[i-1][j] + 1,    // Delete
                    dp[i][j-1] + 1,    // Insert
                    dp[i-1][j-1] + 1   // Replace
                );
            }
        }
    }
    
    return dp[m][n];
}
// Time: O(m*n), Space: O(m*n)

// ============================================================================
// KNAPSACK PROBLEMS
// ============================================================================

// PROBLEM 11: 0/1 Knapsack (Classic)
/**
 * Maximum value with weight constraint, can't take item partially.
 * 
 * 🤔 HOW TO THINK:
 * 1. For each item: Take it or leave it
 * 2. dp[i][w] = max value using first i items with capacity w
 * 3. If take item i: dp[i][w] = values[i] + dp[i-1][w-weights[i]]
 * 4. If skip: dp[i][w] = dp[i-1][w]
 * 5. Take maximum
 * 
 * 🎯 RECOGNITION: "Max value" with "capacity constraint" → Knapsack
 */

function knapsack(weights, values, capacity) {
    const n = weights.length;
    const dp = Array(n + 1).fill(0).map(() => Array(capacity + 1).fill(0));
    
    for (let i = 1; i <= n; i++) {
        for (let w = 0; w <= capacity; w++) {
            if (weights[i-1] <= w) {
                dp[i][w] = Math.max(
                    dp[i-1][w],  // Don't take
                    values[i-1] + dp[i-1][w - weights[i-1]]  // Take
                );
            } else {
                dp[i][w] = dp[i-1][w];
            }
        }
    }
    
    return dp[n][capacity];
}
// Time: O(n*W), Space: O(n*W)

// PROBLEM 12: Partition Equal Subset Sum
/**
 * Can partition array into two subsets with equal sum?
 * 
 * 🤔 HOW TO THINK:
 * 1. Equal sum means each subset has sum = total/2
 * 2. Problem becomes: Can we make sum = total/2?
 * 3. This is subset sum problem (variant of knapsack)
 * 4. dp[i] = can we make sum i?
 * 
 * 🎯 RECOGNITION: "Partition" with equal property → Subset sum (knapsack variant)
 */

function canPartition(nums) {
    const total = nums.reduce((a, b) => a + b, 0);
    if (total % 2 !== 0) return false;
    
    const target = total / 2;
    const dp = new Array(target + 1).fill(false);
    dp[0] = true;
    
    for (let num of nums) {
        for (let i = target; i >= num; i--) {
            dp[i] = dp[i] || dp[i - num];
        }
    }
    
    return dp[target];
}
// Time: O(n*sum), Space: O(sum)

// PROBLEM 13: Coin Change
/**
 * Minimum coins to make amount (infinite coins of each type).
 * 
 * 🤔 HOW TO THINK:
 * 1. For each amount, try using each coin
 * 2. dp[i] = min coins to make amount i
 * 3. dp[i] = min(dp[i], dp[i - coin] + 1) for each coin
 * 4. Unbounded knapsack (can use same coin multiple times)
 * 
 * 🎯 RECOGNITION: "Minimum coins/ways" → Unbounded knapsack/coin change
 */

function coinChange(coins, amount) {
    const dp = new Array(amount + 1).fill(Infinity);
    dp[0] = 0;
    
    for (let i = 1; i <= amount; i++) {
        for (let coin of coins) {
            if (i >= coin) {
                dp[i] = Math.min(dp[i], dp[i - coin] + 1);
            }
        }
    }
    
    return dp[amount] === Infinity ? -1 : dp[amount];
}
// Time: O(n*amount), Space: O(amount)

// PROBLEM 14: Coin Change II (Count Ways)
/**
 * Count number of ways to make amount.
 * 
 * 🤔 HOW TO THINK:
 * 1. dp[i] = number of ways to make amount i
 * 2. For each coin, update all amounts
 * 3. Order matters: Iterate coins outer, amounts inner
 * 4. Avoids counting same combination multiple times
 * 
 * 🎯 RECOGNITION: "Count ways" to make sum → Coin change combinations
 */

function change(amount, coins) {
    const dp = new Array(amount + 1).fill(0);
    dp[0] = 1;
    
    for (let coin of coins) {
        for (let i = coin; i <= amount; i++) {
            dp[i] += dp[i - coin];
        }
    }
    
    return dp[amount];
}
// Time: O(n*amount), Space: O(amount)

// ============================================================================
// ADVANCED DP PROBLEMS
// ============================================================================

// PROBLEM 15: Longest Palindromic Substring
/**
 * Find longest palindromic substring.
 * 
 * 🤔 HOW TO THINK:
 * 1. dp[i][j] = is s[i...j] palindrome?
 * 2. Base: Single char is palindrome
 * 3. Transition: s[i...j] palindrome if s[i]==s[j] && dp[i+1][j-1]
 * 4. Fill diagonally (by length)
 * 5. Track longest while filling
 * 
 * 🎯 RECOGNITION: "Longest palindrome" → 2D DP or expand from center
 */

// Solution 1: Expand from center (More efficient)
function longestPalindrome(s) {
    if (s.length === 0) return "";
    
    let start = 0, maxLen = 0;
    
    function expandAroundCenter(left, right) {
        while (left >= 0 && right < s.length && s[left] === s[right]) {
            left--;
            right++;
        }
        return right - left - 1;
    }
    
    for (let i = 0; i < s.length; i++) {
        let len1 = expandAroundCenter(i, i);      // Odd length
        let len2 = expandAroundCenter(i, i + 1);  // Even length
        let len = Math.max(len1, len2);
        
        if (len > maxLen) {
            maxLen = len;
            start = i - Math.floor((len - 1) / 2);
        }
    }
    
    return s.substring(start, start + maxLen);
}
// Time: O(n²), Space: O(1)

// PROBLEM 16: Regular Expression Matching
/**
 * Match string with pattern containing '.' and '*'.
 * '.' matches any single character
 * '*' matches zero or more of preceding element
 * 
 * 🤔 HOW TO THINK:
 * 1. dp[i][j] = does s[0...i-1] match p[0...j-1]?
 * 2. If p[j-1] is letter or '.': Check if chars match && dp[i-1][j-1]
 * 3. If p[j-1] is '*':
 *    - Zero occurrence: dp[i][j-2]
 *    - One or more: chars match && dp[i-1][j]
 * 4. Complex but systematic
 * 
 * 🎯 RECOGNITION: "Pattern matching" with wildcards → DP with cases
 */

function isMatch(s, p) {
    const m = s.length, n = p.length;
    const dp = Array(m + 1).fill(false).map(() => Array(n + 1).fill(false));
    
    dp[0][0] = true;
    
    // Handle patterns like a*, a*b*, a*b*c*
    for (let j = 2; j <= n; j++) {
        if (p[j-1] === '*') {
            dp[0][j] = dp[0][j-2];
        }
    }
    
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (p[j-1] === '.' || p[j-1] === s[i-1]) {
                dp[i][j] = dp[i-1][j-1];
            } else if (p[j-1] === '*') {
                // Zero occurrence
                dp[i][j] = dp[i][j-2];
                // One or more occurrence
                if (p[j-2] === '.' || p[j-2] === s[i-1]) {
                    dp[i][j] = dp[i][j] || dp[i-1][j];
                }
            }
        }
    }
    
    return dp[m][n];
}
// Time: O(m*n), Space: O(m*n)

// PROBLEM 17: Burst Balloons
/**
 * Burst balloons to maximize coins. Coins = nums[left] * nums[i] * nums[right].
 * 
 * 🤔 HOW TO THINK:
 * 1. Hard to think "which to burst first" (dependencies)
 * 2. Better: Think "which to burst LAST"
 * 3. dp[i][j] = max coins from bursting balloons in range [i, j]
 * 4. Try each balloon k as last one to burst in range
 * 5. Add padding of 1s at both ends
 * 6. Interval DP pattern
 * 
 * 🎯 RECOGNITION: "Maximize" with "order matters" → Interval DP
 */

function maxCoins(nums) {
    const arr = [1, ...nums, 1];  // Add padding
    const n = arr.length;
    const dp = Array(n).fill(0).map(() => Array(n).fill(0));
    
    // Length of interval
    for (let len = 2; len < n; len++) {
        for (let left = 0; left < n - len; left++) {
            let right = left + len;
            
            // Try each balloon as last to burst
            for (let k = left + 1; k < right; k++) {
                dp[left][right] = Math.max(
                    dp[left][right],
                    dp[left][k] + arr[left] * arr[k] * arr[right] + dp[k][right]
                );
            }
        }
    }
    
    return dp[0][n-1];
}
// Time: O(n³), Space: O(n²)

module.exports = {
    climbStairs,
    rob,
    rob2,
    numDecodings,
    wordBreak,
    lengthOfLIS,
    uniquePaths,
    minPathSum,
    longestCommonSubsequence,
    minDistance,
    knapsack,
    canPartition,
    coinChange,
    change,
    longestPalindrome,
    isMatch,
    maxCoins
};
