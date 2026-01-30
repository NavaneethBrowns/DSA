// Breadth First Search (BFS) for Graph

function bfs(graph, startVertex) {
  const visited = new Set();
  const queue = [startVertex];
  const result = [];
  visited.add(startVertex);

  while (queue.length > 0) {
    const vertex = queue.shift();
    result.push(vertex);

    const neighbors = graph.get(vertex) || [];
    for (let neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }

  return result;
}

// BFS shortest path
function bfsShortestPath(graph, start, end) {
  const visited = new Set();
  const queue = [[start, [start]]];
  visited.add(start);

  while (queue.length > 0) {
    const [vertex, path] = queue.shift();

    if (vertex === end) {
      return path;
    }

    const neighbors = graph.get(vertex) || [];
    for (let neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push([neighbor, [...path, neighbor]]);
      }
    }
  }

  return null;
}

module.exports = { bfs, bfsShortestPath };
