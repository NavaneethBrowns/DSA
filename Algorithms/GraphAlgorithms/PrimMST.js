// Prim's Minimum Spanning Tree Algorithm

function primMST(graph, vertices) {
  const mst = [];
  const visited = new Set();
  const edges = [];

  // Start with first vertex
  visited.add(vertices[0]);

  // Add all edges from start vertex
  for (let neighbor in graph[vertices[0]]) {
    edges.push({
      from: vertices[0],
      to: neighbor,
      weight: graph[vertices[0]][neighbor]
    });
  }

  while (visited.size < vertices.length && edges.length > 0) {
    // Sort edges by weight
    edges.sort((a, b) => a.weight - b.weight);

    // Get minimum edge
    const minEdge = edges.shift();

    if (!visited.has(minEdge.to)) {
      visited.add(minEdge.to);
      mst.push(minEdge);

      // Add new edges from the newly visited vertex
      for (let neighbor in graph[minEdge.to]) {
        if (!visited.has(neighbor)) {
          edges.push({
            from: minEdge.to,
            to: neighbor,
            weight: graph[minEdge.to][neighbor]
          });
        }
      }
    }
  }

  return mst;
}

module.exports = primMST;
