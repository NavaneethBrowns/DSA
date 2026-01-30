// Floyd-Warshall Algorithm (All pairs shortest path)

function floydWarshall(graph, vertices) {
  const n = vertices.length;
  const dist = Array(n).fill(0).map(() => Array(n).fill(Infinity));

  // Initialize distances
  for (let i = 0; i < n; i++) {
    dist[i][i] = 0;
  }

  // Fill initial distances from graph
  for (let u in graph) {
    for (let v in graph[u]) {
      const uIndex = vertices.indexOf(u);
      const vIndex = vertices.indexOf(v);
      dist[uIndex][vIndex] = graph[u][v];
    }
  }

  // Floyd-Warshall algorithm
  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (dist[i][k] + dist[k][j] < dist[i][j]) {
          dist[i][j] = dist[i][k] + dist[k][j];
        }
      }
    }
  }

  return dist;
}

module.exports = floydWarshall;
