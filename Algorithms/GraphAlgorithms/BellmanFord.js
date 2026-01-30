// Bellman-Ford Algorithm (handles negative weights)

function bellmanFord(graph, vertices, start) {
  const distances = {};
  const predecessor = {};

  // Initialize distances
  for (let vertex of vertices) {
    distances[vertex] = Infinity;
    predecessor[vertex] = null;
  }
  distances[start] = 0;

  // Relax edges V-1 times
  for (let i = 0; i < vertices.length - 1; i++) {
    for (let edge of graph) {
      const [u, v, weight] = edge;
      if (distances[u] !== Infinity && distances[u] + weight < distances[v]) {
        distances[v] = distances[u] + weight;
        predecessor[v] = u;
      }
    }
  }

  // Check for negative cycles
  for (let edge of graph) {
    const [u, v, weight] = edge;
    if (distances[u] !== Infinity && distances[u] + weight < distances[v]) {
      return { hasNegativeCycle: true };
    }
  }

  return { distances, predecessor, hasNegativeCycle: false };
}

module.exports = bellmanFord;
