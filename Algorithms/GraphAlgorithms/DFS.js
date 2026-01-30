// Depth First Search (DFS) for Graph

function dfsRecursive(graph, startVertex, visited = new Set()) {
  visited.add(startVertex);
  console.log(startVertex);

  const neighbors = graph.get(startVertex) || [];
  for (let neighbor of neighbors) {
    if (!visited.has(neighbor)) {
      dfsRecursive(graph, neighbor, visited);
    }
  }

  return Array.from(visited);
}

function dfsIterative(graph, startVertex) {
  const visited = new Set();
  const stack = [startVertex];
  const result = [];

  while (stack.length > 0) {
    const vertex = stack.pop();

    if (!visited.has(vertex)) {
      visited.add(vertex);
      result.push(vertex);

      const neighbors = graph.get(vertex) || [];
      for (let i = neighbors.length - 1; i >= 0; i--) {
        if (!visited.has(neighbors[i])) {
          stack.push(neighbors[i]);
        }
      }
    }
  }

  return result;
}

module.exports = { dfsRecursive, dfsIterative };
