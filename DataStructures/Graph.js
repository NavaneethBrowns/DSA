/**
 * GRAPH DATA STRUCTURE (Adjacency List Implementation)
 * 
 * THEORY:
 * Non-linear data structure consisting of:
 * - Vertices (Nodes): Data points
 * - Edges: Connections between vertices
 * - Weight: Cost or distance (for weighted graphs)
 * 
 * GRAPH TYPES:
 * - Directed vs Undirected
 * - Weighted vs Unweighted
 * - Cyclic vs Acyclic (DAG)
 * 
 * REPRESENTATIONS:
 * - Adjacency List: Space efficient O(V+E), slower lookup
 * - Adjacency Matrix: Fast lookup O(1), uses O(V²) space
 * 
 * TIME COMPLEXITIES (Adjacency List):
 * - Add vertex: O(1)
 * - Add edge: O(1)
 * - Remove edge: O(E)
 * - Remove vertex: O(V+E)
 * - DFS/BFS: O(V+E)
 * 
 * SPACE COMPLEXITY: O(V+E)
 * 
 * USE CASES:
 * 1. Social Networks (Friend connections)
 * 2. GPS/Maps (Route finding)
 * 3. Computer Networks (Node communication)
 * 4. Recommendation Systems (User preferences)
 * 5. Web Crawling (Link traversal)
 * 6. Game AI (Pathfinding with A* algorithm)
 * 7. Circuit Design (Component connections)
 * 8. Airline Routes (Flight connections)
 * 9. Dependency Resolution (Package management)
 * 10. Compiler Design (Data flow analysis)
 * 11. Molecular Structure (Chemistry)
 * 12. Public Transportation (Route planning)
 * 
 * ALGORITHMS:
 * - DFS/BFS: Graph traversal
 * - Dijkstra: Shortest path (no negative weights)
 * - Bellman-Ford: Shortest path (handles negative)
 * - Floyd-Warshall: All pairs shortest path
 * - Topological Sort: Dependency ordering
 * - MST: Minimum spanning tree (Prim's, Kruskal's)
 * - Bipartite checking
 * - Cycle detection
 * 
 * REAL-WORLD EXAMPLE:
 * Social Media: Users are vertices, friendships are edges
 * Finding shortest path between two people
 */

class Graph {
  constructor() {
    this.adjacencyList = new Map();
  }

  // Add vertex
  addVertex(vertex) {
    if (!this.adjacencyList.has(vertex)) {
      this.adjacencyList.set(vertex, []);
    }
  }

  // Add edge (undirected)
  addEdge(v1, v2) {
    if (!this.adjacencyList.has(v1)) {
      this.addVertex(v1);
    }
    if (!this.adjacencyList.has(v2)) {
      this.addVertex(v2);
    }

    this.adjacencyList.get(v1).push(v2);
    this.adjacencyList.get(v2).push(v1);
  }

  // Add directed edge
  addDirectedEdge(v1, v2) {
    if (!this.adjacencyList.has(v1)) {
      this.addVertex(v1);
    }
    if (!this.adjacencyList.has(v2)) {
      this.addVertex(v2);
    }

    this.adjacencyList.get(v1).push(v2);
  }

  // Remove edge
  removeEdge(v1, v2) {
    this.adjacencyList.set(
      v1,
      this.adjacencyList.get(v1).filter(v => v !== v2)
    );
    this.adjacencyList.set(
      v2,
      this.adjacencyList.get(v2).filter(v => v !== v1)
    );
  }

  // Remove vertex
  removeVertex(vertex) {
    if (!this.adjacencyList.has(vertex)) {
      return;
    }

    for (let v of this.adjacencyList.get(vertex)) {
      this.removeEdge(vertex, v);
    }

    this.adjacencyList.delete(vertex);
  }

  // Depth First Search (DFS)
  dfs(startVertex) {
    const visited = new Set();
    const result = [];

    const traverse = vertex => {
      if (!vertex) return;

      visited.add(vertex);
      result.push(vertex);

      for (let neighbor of this.adjacencyList.get(vertex)) {
        if (!visited.has(neighbor)) {
          traverse(neighbor);
        }
      }
    };

    traverse(startVertex);
    return result;
  }

  // Breadth First Search (BFS)
  bfs(startVertex) {
    const visited = new Set();
    const result = [];
    const queue = [startVertex];
    visited.add(startVertex);

    while (queue.length > 0) {
      const vertex = queue.shift();
      result.push(vertex);

      for (let neighbor of this.adjacencyList.get(vertex)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    return result;
  }

  // Display the graph
  display() {
    for (let [vertex, neighbors] of this.adjacencyList) {
      console.log(`${vertex} -> ${neighbors.join(', ')}`);
    }
  }

  // Get all vertices
  getVertices() {
    return Array.from(this.adjacencyList.keys());
  }

  // Get all edges
  getEdges() {
    const edges = [];
    for (let [vertex, neighbors] of this.adjacencyList) {
      for (let neighbor of neighbors) {
        if (vertex < neighbor) {
          edges.push([vertex, neighbor]);
        }
      }
    }
    return edges;
  }
}

module.exports = Graph;
