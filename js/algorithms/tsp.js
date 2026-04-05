// tsp.js - Travelling Salesman Problem (Nearest Neighbor Heuristic)

function* runTSP(graph, startNodeId, nodesToVisit) {
  // nodesToVisit is an array of IDs representing the locations the ambulance must hit
  if (!nodesToVisit.includes(startNodeId)) {
    nodesToVisit = [startNodeId, ...nodesToVisit];
  }

  let unvisited = new Set(nodesToVisit);
  let path = [];
  let totalDistance = 0;
  
  let currentNode = startNodeId;
  path.push(currentNode);
  unvisited.delete(currentNode);

  yield {
    step: `Started TSP from ${currentNode}. Locations remaining: ${unvisited.size}`,
    activePath: [...path],
    totalDistance,
    currentNode,
    unvisited: Array.from(unvisited)
  };

  while (unvisited.size > 0) {
    let nearestNode = null;
    let shortestDist = Infinity;

    // simplistic distance check
    // since cityGraph might not be fully connected directly, we fallback to coordinates
    // but assuming our graph adjacency list has all direct weights for simplicity
    
    // In a real-world graph, we'd run Dijkstra between all target nodes first to build a complete graph of shortest paths
    // For this module, we assume 'graph' matrix or adjacency has all possible routing costs
    // If not, we will just simulate a direct coordinate distance as heuristic.
    
    const edges = graph[currentNode] || [];
    
    // Find nearest unvisited neighbor
    for (const v of unvisited) {
      const edge = edges.find(e => e.to === v);
      if (edge) {
         if (edge.weight < shortestDist) {
           shortestDist = edge.weight;
           nearestNode = v;
         }
      } else {
         // Fallback if no direct edge: simulate distance = 20
         if (20 < shortestDist) {
           shortestDist = 20;
           nearestNode = v;
         }
      }
    }

    if (!nearestNode) break; // Trapped

    yield {
      step: `Checked remaining locations. Nearest is ${nearestNode} at distance ${shortestDist}.`,
      activePath: [...path],
      totalDistance,
      currentNode,
      unvisited: Array.from(unvisited),
      nextCandidate: nearestNode
    };

    currentNode = nearestNode;
    path.push(currentNode);
    unvisited.delete(currentNode);
    totalDistance += shortestDist;

    yield {
      step: `Ambulance moved to ${currentNode}. Total travel distance is now ${totalDistance}.`,
      activePath: [...path],
      totalDistance,
      currentNode,
      unvisited: Array.from(unvisited)
    };
  }

  // Return to start
  const returnEdge = (graph[currentNode] || []).find(e => e.to === startNodeId);
  const returnDist = returnEdge ? returnEdge.weight : 20; // fallback
  totalDistance += returnDist;
  path.push(startNodeId);

  yield {
    step: `All locations visited! Returning to base ${startNodeId}. Total roundtrip: ${totalDistance}`,
    activePath: [...path],
    totalDistance,
    currentNode: startNodeId,
    unvisited: [],
    finished: true
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = runTSP;
} else {
  window.runTSP = runTSP;
}
