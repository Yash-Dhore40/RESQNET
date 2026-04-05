// bfs.js - Breadth First Search Algorithm Generator

function* runBFS(graph, startNodeId, targetNodeIds = []) {
  const queue = [startNodeId];
  const visited = new Set();
  visited.add(startNodeId);
  const parentMap = new Map(); // To trace path
  parentMap.set(startNodeId, null);

  let activeNode = null;

  yield {
    step: `Initialized BFS queue with starting node ${startNodeId}`,
    activeNodes: [startNodeId],
    visitedNodes: Array.from(visited),
    queue: [...queue]
  };

  while (queue.length > 0) {
    activeNode = queue.shift();
    
    yield {
      step: `Dequeued node ${activeNode}. Checking neighbors.`,
      activeNodes: [activeNode],
      visitedNodes: Array.from(visited),
      queue: [...queue]
    };

    // If we reached a target
    if (targetNodeIds.includes(activeNode)) {
      // Reconstruct path
      let path = [];
      let curr = activeNode;
      while (curr !== null) {
        path.unshift(curr);
        curr = parentMap.get(curr);
      }
      
      yield {
        step: `Target ${activeNode} found! Path: ${path.join(" ╢ ")}.`,
        activeNodes: [...path],
        visitedNodes: Array.from(visited),
        queue: [...queue],
        found: true,
        path: path
      };
      return; 
    }

    const neighbors = graph[activeNode] || [];
    for (const edge of neighbors) {
      if (!visited.has(edge.to)) {
        visited.add(edge.to);
        parentMap.set(edge.to, activeNode);
        queue.push(edge.to);

        yield {
          step: `Visited neighbor ${edge.to} of ${activeNode}. Added to queue.`,
          activeNodes: [activeNode, edge.to],
          visitedNodes: Array.from(visited),
          activeEdges: [`${activeNode}-${edge.to}`],
          queue: [...queue]
        };
      }
    }
  }

  yield {
    step: `Queue empty. Search complete.`,
    activeNodes: [],
    visitedNodes: Array.from(visited),
    queue: [],
    found: false
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = runBFS;
} else {
  window.runBFS = runBFS;
}
