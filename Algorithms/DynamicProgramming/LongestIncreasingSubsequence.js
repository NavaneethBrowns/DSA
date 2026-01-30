// Longest Increasing Subsequence (LIS)

function lis(arr) {
  if (arr.length === 0) return 0;

  const n = arr.length;
  const dp = Array(n).fill(1);

  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (arr[i] > arr[j]) {
        dp[i] = Math.max(dp[i], dp[j] + 1);
      }
    }
  }

  return Math.max(...dp);
}

// Binary search approach (O(n log n))
function lisOptimized(arr) {
  if (arr.length === 0) return 0;

  const tails = [];

  for (let num of arr) {
    let left = 0;
    let right = tails.length;

    while (left < right) {
      const mid = Math.floor((left + right) / 2);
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

module.exports = { lis, lisOptimized };
