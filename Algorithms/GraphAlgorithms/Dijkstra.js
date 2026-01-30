/**
 * DIJKSTRA'S SHORTEST PATH ALGORITHM
 * 
 * PROBLEM STATEMENT:
 * Find shortest path from source to all other vertices
 * in a weighted graph with NON-NEGATIVE weights.
 * 
 * TIME COMPLEXITY:
 * - With binary heap: O((V+E) log V)
 * - With simple array: O(V²)
 * 
 * SPACE COMPLEXITY: O(V)
 * 
 * PREREQUISITES:
 * - Non-negative edge weights
 * - For negative weights, use Bellman-Ford
 * 
 * USE CASES:
 * 1. GPS/Navigation Systems (Route finding)
 * 2. Network Routing Protocols (OSPF)
 * 3. Social Networks (Degrees of separation)
 * 4. Game Development (Pathfinding)
 * 5. Telecommunication Networks
 * 6. Robot Path Planning
 * 7. Map Applications (Google Maps, Waze)
 * 8. Flight Routing (Cheapest/Shortest flights)
 * 9. Network Analysis (Bottlenecks)
 * 10. Computer Networks (Routing optimization)
 * 
 * ALGORITHM STEPS:
 * 1. Initialize distances: source=0, others=infinity
 * 2. Mark all vertices unvisited
 * 3. Current = source vertex
 * 4. For each unvisited neighbor:
 *    If distance via current < stored distance:
 *      Update distance
 * 5. Mark current as visited
 * 6. Pick unvisited vertex with min distance as current
 * 7. Repeat until all visited
 * 
 * ADVANTAGES:
 * - Optimal solution for non-negative weights
 * - Efficient with priority queue
 * - Widely applicable
 * - Deterministic
 * - Works with dense and sparse graphs
 * 
 * DISADVANTAGES:
 * - Cannot handle negative weights
 * - O(V²) with simple array implementation
 * - Greedy approach (only works with non-negative)
 * - Must explore many vertices
 * 
 * REAL-WORLD EXAMPLE:
 * Finding shortest route from New York to Los Angeles
 * Cities are vertices, distances are edge weights
 * Algorithm finds optimal route
 * 
 * PROBLEM:
 * Find shortest path from one city to all others
 */

class PriorityQueue {
  constructor() {
    this.values = [];
  }

  enqueue(val, priority) {
    this.values.push({ val, priority });
    this.sort();
  }

  dequeue() {
    return this.values.shift();
  }

  sort() {
    this.values.sort((a, b) => a.priority - b.priority);
  }
}

function dijkstra(graph, start, end) {
  const distances = {};
  const previous = {};
  const pq = new PriorityQueue();
  
  // Initialize distances
  for (let vertex in graph) {
    if (vertex === start) {
      distances[vertex] = 0;
      pq.enqueue(vertex, 0);
    } else {
      distances[vertex] = Infinity;
      pq.enqueue(vertex, Infinity);
    }
    previous[vertex] = null;
  }

  while (pq.values.length) {
    const smallest = pq.dequeue().val;

    if (smallest === end) {
      const path = [];
      let current = end;
      while (previous[current]) {
        path.push(current);
        current = previous[current];
      }
      path.push(start);
      return { path: path.reverse(), distance: distances[end] };
    }

    if (smallest && distances[smallest] !== Infinity) {
      for (let neighbor in graph[smallest]) {
        const candidate = distances[smallest] + graph[smallest][neighbor];
        if (candidate < distances[neighbor]) {
          distances[neighbor] = candidate;
          previous[neighbor] = smallest;
          pq.enqueue(neighbor, candidate);
        }
      }
    }
  }

  return { path: [], distance: Infinity };
}

module.exports = dijkstra;
