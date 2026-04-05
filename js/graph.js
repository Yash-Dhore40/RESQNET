// graph.js - Canvas-based graph renderer logic

class GraphRenderer {
  constructor(canvasElement, graphData, nodesData) {
    this.canvas = canvasElement;
    if (this.canvas) {
      this.ctx = canvasElement.getContext('2d');
      this.width = canvasElement.width;
      this.height = canvasElement.height;
    }
    this.graphData = graphData; // adjacency list
    this.nodesData = nodesData; // array or map of node metadata (coords)
    
    // UI states
    this.activeNodes = new Set();
    this.visitedNodes = new Set();
    this.activeEdges = new Set(); // "NodeA-NodeB" strings
    this.mstEdges = new Set();
  }

  // Set logical dimensions which map to the dataset 0-100 coordinates
  // Nodes in our data have x: 0-100, y: 0-100, which we scale to canvas width/height
  getCoords(nodeId) {
    const node = this.nodesData.find(n => n.id === nodeId);
    if (!node || !this.canvas) return { x: 0, y: 0 };
    return {
      x: (node.lng / 100) * this.width,
      y: (node.lat / 100) * this.height
    };
  }

  updateState(stateObj) {
    if (stateObj.activeNodes) this.activeNodes = new Set(stateObj.activeNodes);
    if (stateObj.visitedNodes) this.visitedNodes = new Set(stateObj.visitedNodes);
    if (stateObj.activeEdges) this.activeEdges = new Set(stateObj.activeEdges);
    if (stateObj.mstEdges) this.mstEdges = new Set(stateObj.mstEdges);
    this.render();
  }

  drawEdge(u, v, weight, color = "#AAAAAA", lineWidth = 2) {
    if (!this.canvas) return;
    const { x: x1, y: y1 } = this.getCoords(u);
    const { x: x2, y: y2 } = this.getCoords(v);
    
    this.ctx.beginPath();
    this.ctx.moveTo(x1, y1);
    this.ctx.lineTo(x2, y2);
    this.ctx.strokeStyle = color;
    this.ctx.lineWidth = lineWidth;
    this.ctx.stroke();
    
    // Draw weight
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    this.ctx.fillStyle = "#FFFFFF";
    this.ctx.font = "12px sans-serif";
    this.ctx.fillText(weight.toString(), mx, my - 5);
  }

  drawNode(nodeId, name, color = "#1A8FE3") {
    if (!this.canvas) return;
    const { x, y } = this.getCoords(nodeId);
    
    this.ctx.beginPath();
    this.ctx.arc(x, y, 15, 0, Math.PI * 2);
    this.ctx.fillStyle = color;
    this.ctx.fill();
    this.ctx.strokeStyle = "#FFFFFF";
    this.ctx.stroke();

    this.ctx.fillStyle = "#FFFFFF";
    this.ctx.font = "10px sans-serif";
    this.ctx.fillText(name, x - 15, y + 25);
  }

  render() {
    if (!this.canvas) return;
    this.ctx.clearRect(0, 0, this.width, this.height);

    // Draw all edges from graphData
    const drawnPairs = new Set();
    for (const [u, edges] of Object.entries(this.graphData)) {
      for (const edge of edges) {
        const v = edge.to;
        const pair = [u, v].sort().join("-");
        if (drawnPairs.has(pair)) continue;
        drawnPairs.add(pair);

        let color = "#555555";
        let width = 2;
        if (this.activeEdges.has(`${u}-${v}`) || this.activeEdges.has(`${v}-${u}`)) {
          color = "#E84545"; // Red for active
          width = 3;
        } else if (this.mstEdges.has(`${u}-${v}`) || this.mstEdges.has(`${v}-${u}`)) {
          color = "#00FF00"; // Green for MST
          width = 4;
        }
        this.drawEdge(u, v, edge.weight, color, width);
      }
    }

    // Draw nodes
    for (const node of this.nodesData) {
      let color = node.id.startsWith('H') ? "#0D47A1" : "#1B5E20"; // Blue for hospital, Green for camp
      if (this.activeNodes.has(node.id)) {
        color = "#E84545"; // Highlight Active
      } else if (this.visitedNodes.has(node.id)) {
        color = "#FF9800"; // Orange for visited
      }
      this.drawNode(node.id, node.name, color);
    }
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = GraphRenderer;
} else {
  window.GraphRenderer = GraphRenderer;
}
