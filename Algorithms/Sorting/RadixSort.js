// Radix Sort

function radixSort(arr) {
  if (arr.length === 0) return arr;

  const result = [...arr];
  const max = Math.max(...result);
  let exp = 1;

  while (Math.floor(max / exp) > 0) {
    countingSortByDigit(result, exp);
    exp *= 10;
  }

  return result;
}

function countingSortByDigit(arr, exp) {
  const n = arr.length;
  const count = new Array(10).fill(0);
  const output = new Array(n).fill(0);

  for (let i = 0; i < n; i++) {
    const digit = Math.floor((arr[i] / exp) % 10);
    count[digit]++;
  }

  for (let i = 1; i < 10; i++) {
    count[i] += count[i - 1];
  }

  for (let i = n - 1; i >= 0; i--) {
    const digit = Math.floor((arr[i] / exp) % 10);
    output[count[digit] - 1] = arr[i];
    count[digit]--;
  }

  for (let i = 0; i < n; i++) {
    arr[i] = output[i];
  }
}

module.exports = radixSort;
