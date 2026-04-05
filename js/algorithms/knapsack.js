// knapsack.js - Greedy Fractional Knapsack Algorithm

function* runKnapsack(supplies, maxWeight) {
  yield {
    step: `Initialized Knapsack. Capacity: ${maxWeight}kg`,
    supplies: [...supplies],
    currentWeight: 0,
    currentValue: 0,
    packedItems: []
  };

  // Convert array to objects with ratio
  let items = supplies.map(s => ({
    ...s,
    ratio: s.value / s.weight
  }));

  // Sort by ratio descending (Merge sort approach simulation but JS native sort is fine for demo)
  items.sort((a, b) => b.ratio - a.ratio);

  yield {
    step: `Sorted supplies by value/weight ratio descending.`,
    supplies: [...items],
    currentWeight: 0,
    currentValue: 0,
    packedItems: []
  };

  let currentWeight = 0;
  let currentValue = 0;
  let packedItems = [];

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    
    if (currentWeight >= maxWeight) {
       yield {
         step: `Knapsack is full. Terminating.`,
         currentWeight,
         currentValue,
         packedItems: [...packedItems]
       };
       break;
    }

    yield {
      step: `Checking item: ${item.name} (Weight: ${item.weight}, Value: ${item.value}, Ratio: ${item.ratio.toFixed(2)})`,
      currentWeight,
      currentValue,
      packedItems: [...packedItems],
      activeItem: item.id
    };

    let remainingWeight = maxWeight - currentWeight;

    if (item.weight <= remainingWeight) {
      // Pack whole item
      currentWeight += item.weight;
      currentValue += item.value;
      packedItems.push({ id: item.id, name: item.name, fraction: 1, addedWeight: item.weight, addedValue: item.value });

      yield {
        step: `Packed entire ${item.name}.`,
        currentWeight,
        currentValue,
        packedItems: [...packedItems]
      };
    } else {
      // Pack fraction
      let fraction = remainingWeight / item.weight;
      let addedVal = item.value * fraction;
      currentWeight += remainingWeight;
      currentValue += addedVal;
      packedItems.push({ id: item.id, name: item.name, fraction, addedWeight: remainingWeight, addedValue: addedVal });

      yield {
        step: `Packed ${(fraction * 100).toFixed(0)}% of ${item.name}. Capacity reached!`,
        currentWeight,
        currentValue,
        packedItems: [...packedItems]
      };
      break;
    }
  }

  yield {
    step: `Knapsack filling complete. Used: ${currentWeight.toFixed(2)}kg, Value: ${currentValue.toFixed(2)}`,
    currentWeight,
    currentValue,
    packedItems: [...packedItems],
    finished: true
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = runKnapsack;
} else {
  window.runKnapsack = runKnapsack;
}
