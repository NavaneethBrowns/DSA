// Topological Sort (for Directed Acyclic Graph)

function topologicalSortDFS(graph, vertices) {
  const visited = new Set();
  const stack = [];

  function dfs(vertex) {
    visited.add(vertex);
    const neighbors = graph.get(vertex) || [];

    for (let neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        dfs(neighbor);
      }
    }

    stack.push(vertex);
  }

  for (let vertex of vertices) {
    if (!visited.has(vertex)) {
      dfs(vertex);
    }
  }

  return stack.reverse();
}

// Kahn's Algorithm (BFS approach)
function topologicalSortKahn(graph, vertices) {
  const inDegree = new Map();
  const result = [];
  const queue = [];

  // Initialize in-degree
  for (let vertex of vertices) {
    inDegree.set(vertex, 0);
  }

  // Calculate in-degrees
  for (let vertex of vertices) {
    const neighbors = graph.get(vertex) || [];
    for (let neighbor of neighbors) {
      inDegree.set(neighbor, inDegree.get(neighbor) + 1);
    }
  }

  // Add vertices with 0 in-degree
  for (let [vertex, degree] of inDegree) {
    if (degree === 0) {
      queue.push(vertex);
    }
  }

  while (queue.length > 0) {
    const vertex = queue.shift();
    result.push(vertex);

    const neighbors = graph.get(vertex) || [];
    for (let neighbor of neighbors) {
      inDegree.set(neighbor, inDegree.get(neighbor) - 1);
      if (inDegree.get(neighbor) === 0) {
        queue.push(neighbor);
      }
    }
  }

  // Check for cycle
  if (result.length !== vertices.length) {
    return null; // Graph has cycle
  }

  return result;
}

module.exports = { topologicalSortDFS, topologicalSortKahn };
