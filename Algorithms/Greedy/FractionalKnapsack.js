// Fractional Knapsack Problem

function fractionalKnapsack(items, capacity) {
  // Calculate value per weight ratio
  const itemsWithRatio = items.map(item => ({
    ...item,
    ratio: item.value / item.weight
  }));

  // Sort by ratio in descending order
  itemsWithRatio.sort((a, b) => b.ratio - a.ratio);

  let totalValue = 0;
  let remainingCapacity = capacity;
  const selected = [];

  for (let item of itemsWithRatio) {
    if (remainingCapacity === 0) break;

    if (item.weight <= remainingCapacity) {
      // Take entire item
      totalValue += item.value;
      remainingCapacity -= item.weight;
      selected.push({ ...item, fraction: 1 });
    } else {
      // Take fraction of item
      const fraction = remainingCapacity / item.weight;
      totalValue += item.value * fraction;
      selected.push({ ...item, fraction });
      remainingCapacity = 0;
    }
  }

  return { totalValue, selected };
}

module.exports = fractionalKnapsack;
