// prim.js - Prim's MST Algorithm Generator

function* runPrim(graph, startNodeId) {
  const mstEdges = [];
  const visited = new Set();
  visited.add(startNodeId);
  const edgesQueue = []; // simplistic priority queue simulation

  // Helper to add edges of a node to our "queue"
  const addEdges = (node) => {
    for (const edge of (graph[node] || [])) {
      if (!visited.has(edge.to)) {
        edgesQueue.push({ from: node, to: edge.to, weight: edge.weight });
      }
    }
    // Sort edges by weight ascending
    edgesQueue.sort((a, b) => a.weight - b.weight);
  };

  addEdges(startNodeId);

  yield {
    step: `Starting Prim's from ${startNodeId}. Added its edges to priority queue.`,
    activeNodes: [startNodeId],
    visitedNodes: Array.from(visited),
    mstEdges: []
  };

  while (edgesQueue.length > 0) {
    // Pick the smallest edge
    const minEdge = edgesQueue.shift();

    yield {
      step: `Checking smallest available edge: ${minEdge.from}-${minEdge.to} (Weight: ${minEdge.weight})`,
      activeNodes: [minEdge.from, minEdge.to],
      visitedNodes: Array.from(visited),
      activeEdges: [`${minEdge.from}-${minEdge.to}`],
      mstEdges: mstEdges.map(e => `${e.from}-${e.to}`)
    };

    if (!visited.has(minEdge.to)) {
      visited.add(minEdge.to);
      mstEdges.push(minEdge);
      addEdges(minEdge.to);

      yield {
        step: `Added edge ${minEdge.from}-${minEdge.to} to MST.`,
        activeNodes: [minEdge.to],
        visitedNodes: Array.from(visited),
        activeEdges: [],
        mstEdges: mstEdges.map(e => `${e.from}-${e.to}`)
      };
    } else {
      yield {
        step: `Edge ${minEdge.from}-${minEdge.to} creates a cycle. Discarding.`,
        activeNodes: [],
        visitedNodes: Array.from(visited),
        activeEdges: [],
        mstEdges: mstEdges.map(e => `${e.from}-${e.to}`)
      };
    }
  }

  yield {
    step: `Prim's Algorithm Complete. MST built.`,
    activeNodes: [],
    visitedNodes: Array.from(visited),
    mstEdges: mstEdges.map(e => `${e.from}-${e.to}`),
    finalMST: mstEdges
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = runPrim;
} else {
  window.runPrim = runPrim;
}
