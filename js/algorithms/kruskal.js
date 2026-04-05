// kruskal.js - Kruskal's MST Algorithm (with Union-Find)

// Union-Find basic implementation
class DisjointSet {
  constructor(nodes) {
    this.parent = {};
    nodes.forEach(n => this.parent[n] = n);
  }
  find(i) {
    if (this.parent[i] == i) return i;
    return this.find(this.parent[i]);
  }
  union(i, j) {
    let irep = this.find(i);
    let jrep = this.find(j);
    this.parent[irep] = jrep;
  }
}

function* runKruskal(graph) {
  const allNodes = Object.keys(graph);
  const ds = new DisjointSet(allNodes);
  const mstEdges = [];
  
  // Extract all unique edges
  const edgeList = [];
  const edgeSet = new Set();
  
  for (const u of allNodes) {
    for (const v of graph[u]) {
      const pair = [u, v.to].sort().join("-");
      if (!edgeSet.has(pair)) {
        edgeSet.add(pair);
        edgeList.push({ u: u, v: v.to, weight: v.weight, id: pair });
      }
    }
  }

  yield {
    step: `Extracted all graph edges. Beginning sorting.`,
    activeEdges: [],
    mstEdges: []
  };

  // Sort edges
  edgeList.sort((a, b) => a.weight - b.weight);

  yield {
    step: `Edges sorted by weight. Disjoint set initialized for ${allNodes.length} nodes.`,
    activeEdges: [],
    mstEdges: []
  };

  for (const edge of edgeList) {
    yield {
      step: `Checking edge ${edge.u}-${edge.v} (Weight: ${edge.weight})`,
      activeEdges: [edge.id],
      mstEdges: mstEdges.map(e => e.id)
    };

    const rootU = ds.find(edge.u);
    const rootV = ds.find(edge.v);

    if (rootU !== rootV) {
      ds.union(rootU, rootV);
      mstEdges.push(edge);
      
      yield {
        step: `Added edge ${edge.u}-${edge.v} to MST. Disjoint sets merged.`,
        activeEdges: [],
        mstEdges: mstEdges.map(e => e.id)
      };
    } else {
      yield {
        step: `Edge ${edge.u}-${edge.v} forms a cycle (same root). Discarding.`,
        activeEdges: [],
        mstEdges: mstEdges.map(e => e.id)
      };
    }
  }

  yield {
    step: `Kruskal's Algorithm Complete. MST built.`,
    activeEdges: [],
    mstEdges: mstEdges.map(e => e.id),
    finalMST: mstEdges
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = runKruskal;
} else {
  window.runKruskal = runKruskal;
}
