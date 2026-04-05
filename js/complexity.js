// complexity.js - Live complexity panel controller logic

class ComplexityTracker {
  constructor(algorithmName, baseTimeComplexity, baseSpaceComplexity) {
    this.algorithmName = algorithmName;
    this.baseTimeComplexity = baseTimeComplexity; // e.g., "O(V + E)"
    this.baseSpaceComplexity = baseSpaceComplexity; // e.g., "O(V)"
    this.datasetSize = {}; // e.g., { V: 10, E: 15 }
    this.operationsCount = 0;
    this.memoryAllocations = 0; // rough track of array pushes/creations
  }

  setDatasetSize(params) {
    this.datasetSize = { ...this.datasetSize, ...params };
  }

  incrementOperation(amount = 1) {
    this.operationsCount += amount;
  }

  incrementMemory(amount = 1) {
    this.memoryAllocations += amount;
  }

  reset() {
    this.operationsCount = 0;
    this.memoryAllocations = 0;
  }

  getState() {
    return {
      algorithm: this.algorithmName,
      baseTime: this.baseTimeComplexity,
      baseSpace: this.baseSpaceComplexity,
      dataset: this.datasetSize,
      operations: this.operationsCount,
      memoryUnits: this.memoryAllocations
    };
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ComplexityTracker;
} else {
  window.ComplexityTracker = ComplexityTracker;
}
