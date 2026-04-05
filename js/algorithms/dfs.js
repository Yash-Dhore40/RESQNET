// dfs.js - Depth First Search Algorithm Generator

function* runDFS(graph, startNodeId, targetNodeIds = []) {
  const stack = [startNodeId];
  const visited = new Set();
  const parentMap = new Map();
  parentMap.set(startNodeId, null);

  yield {
    step: `Initialized DFS stack with starting node ${startNodeId}`,
    activeNodes: [startNodeId],
    visitedNodes: Array.from(visited),
    stack: [...stack]
  };

  while (stack.length > 0) {
    const activeNode = stack.pop();

    if (!visited.has(activeNode)) {
      visited.add(activeNode);
      
      yield {
        step: `Popped and visited node ${activeNode}. Checking neighbors.`,
        activeNodes: [activeNode],
        visitedNodes: Array.from(visited),
        stack: [...stack]
      };

      if (targetNodeIds.includes(activeNode)) {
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
          stack: [...stack],
          found: true,
          path: path
        };
        return;
      }

      const neighbors = graph[activeNode] || [];
      // Push in reverse order to visit in forward defined order (aesthetic preference)
      for (let i = neighbors.length - 1; i >= 0; i--) {
        const edge = neighbors[i];
        if (!visited.has(edge.to)) {
          stack.push(edge.to);
          parentMap.set(edge.to, activeNode);
          
          yield {
            step: `Pushed unvisited neighbor ${edge.to} of ${activeNode} to stack.`,
            activeNodes: [activeNode, edge.to],
            visitedNodes: Array.from(visited),
            activeEdges: [`${activeNode}-${edge.to}`],
            stack: [...stack]
          };
        }
      }
    }
  }

  yield {
    step: `Stack empty. Search complete.`,
    activeNodes: [],
    visitedNodes: Array.from(visited),
    stack: [],
    found: false
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = runDFS;
} else {
  window.runDFS = runDFS;
}
