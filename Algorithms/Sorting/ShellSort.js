// Shell Sort

function shellSort(arr) {
  const result = [...arr];
  const n = result.length;

  // Start with a large gap and reduce it
  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < n; i++) {
      const temp = result[i];
      let j;

      for (j = i; j >= gap && result[j - gap] > temp; j -= gap) {
        result[j] = result[j - gap];
      }

      result[j] = temp;
    }
  }

  return result;
}

module.exports = shellSort;
