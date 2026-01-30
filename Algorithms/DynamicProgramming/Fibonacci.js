/**
 * FIBONACCI SEQUENCE - DYNAMIC PROGRAMMING
 * 
 * PROBLEM STATEMENT:
 * Fibonacci(n) = Fib(n-1) + Fib(n-2), where Fib(0)=0, Fib(1)=1
 * Classic example of overlapping subproblems
 * 
 * APPROACHES:
 * 1. Recursive: O(2^n) - EXPONENTIAL, Very slow
 * 2. Memoization: O(n) - Top-down DP, Recursion with caching
 * 3. Tabulation: O(n) - Bottom-up DP, Iterative
 * 4. Space-Optimized: O(1) - Store only last two values
 * 
 * USE CASES:
 * 1. Understanding DP concepts
 * 2. Performance optimization demo
 * 3. Fibonacci heap data structure
 * 4. Mathematical sequences
 * 5. Nature patterns (flowers, shells)
 * 6. Algorithm analysis teaching
 * 7. Recursion examples
 * 8. Memoization patterns
 * 
 * COMPARISON:
 * - Recursive: F(40) takes minutes
 * - Memoized: F(40) takes milliseconds
 * - Tabulation: F(1000) takes milliseconds
 * 
 * KEY INSIGHT:
 * Naive recursion recomputes same values many times
 * F(5) calls F(4) and F(3)
 * F(4) calls F(3) and F(2)
 * Notice F(3) computed twice! This multiplies exponentially.
 * 
 * DP SOLUTION:
 * Store previously computed results to avoid recalculation
 * Trade memory for speed (Space-Time Tradeoff)
 * 
 * REAL-WORLD APPLICATIONS:
 * - Fibonacci heaps in advanced data structures
 * - Analysis of algorithms (Fibonacci numbers appear)
 * - Financial modeling (Fibonacci ratios)
 * - Computer graphics algorithms
 * - Approximation algorithms
 * 
 * PROBLEM:
 * Given n, return Fibonacci(n) efficiently
 */

// Recursive (Exponential Time) - DO NOT USE for large n
function fibRecursive(n) {
  if (n <= 1) return n;
  return fibRecursive(n - 1) + fibRecursive(n - 2);
}

/**
 * Memoization (Top-Down DP)
 * Recursion with caching - O(n) time, O(n) space
 */
function fibMemoization(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;

  memo[n] = fibMemoization(n - 1, memo) + fibMemoization(n - 2, memo);
  return memo[n];
}

/**
 * Tabulation (Bottom-Up DP)
 * Iterative approach - O(n) time, O(n) space
 */
function fibTabulation(n) {
  if (n <= 1) return n;

  const dp = [0, 1];
  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }
  return dp[n];
}

/**
 * Space-Optimized Tabulation
 * Only store last two values - O(n) time, O(1) space
 * BEST SOLUTION FOR MOST CASES
 */
function fibOptimized(n) {
  if (n <= 1) return n;

  let prev2 = 0;
  let prev1 = 1;

  for (let i = 2; i <= n; i++) {
    const current = prev1 + prev2;
    prev2 = prev1;
    prev1 = current;
  }

  return prev1;
}

module.exports = { fibRecursive, fibMemoization, fibTabulation, fibOptimized };
