// Matrix Chain Multiplication

function matrixChainOrder(dimensions) {
  const n = dimensions.length - 1;
  const dp = Array(n).fill(0).map(() => Array(n).fill(0));

  for (let len = 2; len <= n; len++) {
    for (let i = 0; i < n - len + 1; i++) {
      const j = i + len - 1;
      dp[i][j] = Infinity;

      for (let k = i; k < j; k++) {
        const cost = dp[i][k] + dp[k + 1][j] + 
                    dimensions[i] * dimensions[k + 1] * dimensions[j + 1];
        
        if (cost < dp[i][j]) {
          dp[i][j] = cost;
        }
      }
    }
  }

  return dp[0][n - 1];
}

module.exports = matrixChainOrder;
