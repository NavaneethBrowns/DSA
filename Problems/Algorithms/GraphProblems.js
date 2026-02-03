/**
 * ============================================================================
 * GRAPH ALGORITHM PROBLEMS - COMPREHENSIVE EDITION
 * ============================================================================
 * 
 * 🎯 GRAPH PATTERN RECOGNITION:
 * - "Connected components" → DFS/BFS or Union-Find
 * - "Shortest path" (unweighted) → BFS
 * - "Shortest path" (weighted, non-negative) → Dijkstra
 * - "Shortest path" (negative weights) → Bellman-Ford
 * - "All pairs shortest path" → Floyd-Warshall
 * - "Is there a path?" → DFS/BFS
 * - "Cycle detection" → DFS with colors or Union-Find
 * - "Topological order" → DFS or Kahn's algorithm
 * - "Minimum spanning tree" → Prim's or Kruskal's
 */

// ============================================================================
// BFS/DFS PROBLEMS
// ============================================================================

// PROBLEM 1: Number of Islands
/**
 * Count number of islands (connected 1s) in 2D grid.
 * 
 * 🤔 HOW TO THINK:
 * 1. Each island is a connected component
 * 2. Start DFS/BFS from each unvisited '1'
 * 3. Mark all connected '1's as visited
 * 4. Count how many times we start a new search
 * 
 * 🎯 RECOGNITION: "Connected components" in grid → DFS/BFS
 */

function numIslands(grid) {
    if (grid.length === 0) return 0;
    
    const rows = grid.length, cols = grid[0].length;
    let count = 0;
    
    function dfs(r, c) {
        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] === '0') {
            return;
        }
        
        grid[r][c] = '0';  // Mark as visited
        
        // Explore 4 directions
        dfs(r + 1, c);
        dfs(r - 1, c);
        dfs(r, c + 1);
        dfs(r, c - 1);
    }
    
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === '1') {
                count++;
                dfs(r, c);
            }
        }
    }
    
    return count;
}
// Time: O(m*n), Space: O(m*n) for recursion

// PROBLEM 2: Clone Graph
/**
 * Deep copy an undirected graph.
 * 
 * 🤔 HOW TO THINK:
 * 1. Need to copy all nodes and edges
 * 2. Use HashMap: original node -> cloned node
 * 3. DFS/BFS to traverse, create nodes on first visit
 * 4. Add edges when both nodes are created
 * 
 * 🎯 RECOGNITION: "Clone" or "deep copy" graph → DFS/BFS with HashMap
 */

class Node {
    constructor(val) {
        this.val = val;
        this.neighbors = [];
    }
}

function cloneGraph(node) {
    if (!node) return null;
    
    const visited = new Map();
    
    function dfs(node) {
        if (visited.has(node)) {
            return visited.get(node);
        }
        
        const clone = new Node(node.val);
        visited.set(node, clone);
        
        for (let neighbor of node.neighbors) {
            clone.neighbors.push(dfs(neighbor));
        }
        
        return clone;
    }
    
    return dfs(node);
}
// Time: O(V+E), Space: O(V)

// PROBLEM 3: Course Schedule (Cycle Detection)
/**
 * Can finish all courses given prerequisites? (Detect cycle in directed graph)
 * 
 * 🤔 HOW TO THINK:
 * 1. Courses are nodes, prerequisites are directed edges
 * 2. Can complete if no cycle (circular dependencies)
 * 3. DFS with three states: unvisited, visiting, visited
 * 4. If we reach a "visiting" node, there's a cycle
 * 
 * 🎯 RECOGNITION: "Can finish all" or "circular dependency" → Cycle detection
 */

function canFinish(numCourses, prerequisites) {
    const graph = Array(numCourses).fill(0).map(() => []);
    
    // Build adjacency list
    for (let [course, prereq] of prerequisites) {
        graph[prereq].push(course);
    }
    
    const state = new Array(numCourses).fill(0);  // 0: unvisited, 1: visiting, 2: visited
    
    function hasCycle(course) {
        if (state[course] === 1) return true;   // Cycle found
        if (state[course] === 2) return false;  // Already checked
        
        state[course] = 1;  // Mark as visiting
        
        for (let next of graph[course]) {
            if (hasCycle(next)) return true;
        }
        
        state[course] = 2;  // Mark as visited
        return false;
    }
    
    for (let i = 0; i < numCourses; i++) {
        if (hasCycle(i)) return false;
    }
    
    return true;
}
// Time: O(V+E), Space: O(V+E)

// PROBLEM 4: Course Schedule II (Topological Sort)
/**
 * Return course order that satisfies all prerequisites.
 * 
 * 🤔 HOW TO THINK:
 * 1. Need topological ordering
 * 2. Two approaches: DFS (postorder) or BFS (Kahn's algorithm)
 * 3. Kahn's: Start with nodes having no incoming edges
 * 4. Remove nodes and edges, repeat
 * 
 * 🎯 RECOGNITION: "Order" with dependencies → Topological sort
 */

// Kahn's Algorithm (BFS)
function findOrder(numCourses, prerequisites) {
    const graph = Array(numCourses).fill(0).map(() => []);
    const indegree = new Array(numCourses).fill(0);
    
    // Build graph and compute indegrees
    for (let [course, prereq] of prerequisites) {
        graph[prereq].push(course);
        indegree[course]++;
    }
    
    // Start with courses having no prerequisites
    const queue = [];
    for (let i = 0; i < numCourses; i++) {
        if (indegree[i] === 0) {
            queue.push(i);
        }
    }
    
    const order = [];
    
    while (queue.length > 0) {
        let course = queue.shift();
        order.push(course);
        
        for (let next of graph[course]) {
            indegree[next]--;
            if (indegree[next] === 0) {
                queue.push(next);
            }
        }
    }
    
    return order.length === numCourses ? order : [];
}
// Time: O(V+E), Space: O(V+E)

// PROBLEM 5: Pacific Atlantic Water Flow
/**
 * Find cells where water can flow to both Pacific and Atlantic oceans.
 * 
 * 🤔 HOW TO THINK:
 * 1. Water flows from high to low
 * 2. Reverse thinking: Start from oceans, go uphill
 * 3. DFS from Pacific border, mark reachable cells
 * 4. DFS from Atlantic border, mark reachable cells
 * 5. Intersection is the answer
 * 
 * 🎯 RECOGNITION: "Reachability" from multiple sources → Multi-source BFS/DFS
 */

function pacificAtlantic(heights) {
    if (heights.length === 0) return [];
    
    const rows = heights.length, cols = heights[0].length;
    const pacific = Array(rows).fill(0).map(() => Array(cols).fill(false));
    const atlantic = Array(rows).fill(0).map(() => Array(cols).fill(false));
    
    function dfs(r, c, visited) {
        visited[r][c] = true;
        
        const directions = [[0,1], [0,-1], [1,0], [-1,0]];
        for (let [dr, dc] of directions) {
            let nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols &&
                !visited[nr][nc] && heights[nr][nc] >= heights[r][c]) {
                dfs(nr, nc, visited);
            }
        }
    }
    
    // DFS from Pacific border
    for (let c = 0; c < cols; c++) dfs(0, c, pacific);
    for (let r = 0; r < rows; r++) dfs(r, 0, pacific);
    
    // DFS from Atlantic border
    for (let c = 0; c < cols; c++) dfs(rows - 1, c, atlantic);
    for (let r = 0; r < rows; r++) dfs(r, cols - 1, atlantic);
    
    // Find intersection
    const result = [];
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (pacific[r][c] && atlantic[r][c]) {
                result.push([r, c]);
            }
        }
    }
    
    return result;
}
// Time: O(m*n), Space: O(m*n)

// PROBLEM 6: Surrounded Regions
/**
 * Capture all regions surrounded by 'X' (flip 'O' to 'X').
 * 
 * 🤔 HOW TO THINK:
 * 1. Can't capture 'O's on border or connected to border
 * 2. Find all border 'O's and their connected components
 * 3. Mark them as safe
 * 4. Flip all remaining 'O's to 'X'
 * 
 * 🎯 RECOGNITION: "Capture/surround" → Mark safe regions, flip rest
 */

function solve(board) {
    if (board.length === 0) return;
    
    const rows = board.length, cols = board[0].length;
    
    function dfs(r, c) {
        if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] !== 'O') {
            return;
        }
        
        board[r][c] = '#';  // Mark as safe
        dfs(r + 1, c);
        dfs(r - 1, c);
        dfs(r, c + 1);
        dfs(r, c - 1);
    }
    
    // Mark safe 'O's from borders
    for (let r = 0; r < rows; r++) {
        dfs(r, 0);
        dfs(r, cols - 1);
    }
    for (let c = 0; c < cols; c++) {
        dfs(0, c);
        dfs(rows - 1, c);
    }
    
    // Flip remaining 'O's to 'X', restore '#' to 'O'
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (board[r][c] === 'O') {
                board[r][c] = 'X';
            } else if (board[r][c] === '#') {
                board[r][c] = 'O';
            }
        }
    }
}
// Time: O(m*n), Space: O(m*n)

// ============================================================================
// SHORTEST PATH PROBLEMS
// ============================================================================

// PROBLEM 7: Word Ladder
/**
 * Transform beginWord to endWord changing one letter at a time (BFS shortest path).
 * 
 * 🤔 HOW TO THINK:
 * 1. Each word is a node, edges between words differing by one letter
 * 2. Find shortest path from begin to end
 * 3. Unweighted graph → BFS
 * 4. Use queue, track levels
 * 
 * 🎯 RECOGNITION: "Shortest transformation" → BFS
 */

function ladderLength(beginWord, endWord, wordList) {
    const wordSet = new Set(wordList);
    if (!wordSet.has(endWord)) return 0;
    
    const queue = [[beginWord, 1]];
    
    while (queue.length > 0) {
        let [word, steps] = queue.shift();
        
        if (word === endWord) return steps;
        
        // Try all possible one-letter changes
        for (let i = 0; i < word.length; i++) {
            for (let c = 97; c <= 122; c++) {  // 'a' to 'z'
                let newWord = word.slice(0, i) + String.fromCharCode(c) + word.slice(i + 1);
                
                if (wordSet.has(newWord)) {
                    queue.push([newWord, steps + 1]);
                    wordSet.delete(newWord);  // Mark as visited
                }
            }
        }
    }
    
    return 0;
}
// Time: O(M² * N) where M is word length, N is word count, Space: O(N)

// PROBLEM 8: Network Delay Time (Dijkstra)
/**
 * Find time for all nodes to receive signal from source.
 * 
 * 🤔 HOW TO THINK:
 * 1. Weighted directed graph, shortest path from source to all
 * 2. Dijkstra's algorithm
 * 3. Use min heap (priority queue) for efficiency
 * 4. Answer: max of all shortest paths
 * 
 * 🎯 RECOGNITION: "Time to reach all" → Dijkstra, return max distance
 */

function networkDelayTime(times, n, k) {
    const graph = Array(n + 1).fill(0).map(() => []);
    
    // Build adjacency list
    for (let [u, v, w] of times) {
        graph[u].push([v, w]);
    }
    
    const dist = new Array(n + 1).fill(Infinity);
    dist[k] = 0;
    
    // Min heap (simplified with array)
    const heap = [[0, k]];  // [distance, node]
    
    while (heap.length > 0) {
        heap.sort((a, b) => a[0] - b[0]);
        let [d, node] = heap.shift();
        
        if (d > dist[node]) continue;
        
        for (let [neighbor, weight] of graph[node]) {
            let newDist = d + weight;
            if (newDist < dist[neighbor]) {
                dist[neighbor] = newDist;
                heap.push([newDist, neighbor]);
            }
        }
    }
    
    let maxDist = 0;
    for (let i = 1; i <= n; i++) {
        if (dist[i] === Infinity) return -1;
        maxDist = Math.max(maxDist, dist[i]);
    }
    
    return maxDist;
}
// Time: O((V+E) log V), Space: O(V+E)

// PROBLEM 9: Cheapest Flights Within K Stops (Modified Dijkstra/Bellman-Ford)
/**
 * Find cheapest price with at most K stops.
 * 
 * 🤔 HOW TO THINK:
 * 1. Like shortest path but with constraint on number of edges
 * 2. Can't use pure Dijkstra (doesn't track stops)
 * 3. Modified BFS or Bellman-Ford
 * 4. Track (node, cost, stops)
 * 
 * 🎯 RECOGNITION: "Shortest path with constraint" → Modified Dijkstra or BFS
 */

function findCheapestPrice(n, flights, src, dst, k) {
    const graph = Array(n).fill(0).map(() => []);
    
    for (let [from, to, price] of flights) {
        graph[from].push([to, price]);
    }
    
    const costs = new Array(n).fill(Infinity);
    costs[src] = 0;
    
    const queue = [[src, 0, 0]];  // [node, cost, stops]
    
    while (queue.length > 0) {
        let [node, cost, stops] = queue.shift();
        
        if (stops > k) continue;
        
        for (let [neighbor, price] of graph[node]) {
            let newCost = cost + price;
            if (newCost < costs[neighbor]) {
                costs[neighbor] = newCost;
                queue.push([neighbor, newCost, stops + 1]);
            }
        }
    }
    
    return costs[dst] === Infinity ? -1 : costs[dst];
}
// Time: O(V + E*K), Space: O(V+E)

// ============================================================================
// UNION-FIND PROBLEMS
// ============================================================================

// PROBLEM 10: Number of Connected Components
/**
 * Count connected components in undirected graph.
 * 
 * 🤔 HOW TO THINK:
 * 1. Can use DFS/BFS, but Union-Find is perfect
 * 2. Initially n components (each node alone)
 * 3. For each edge, union two nodes
 * 4. Count remaining components
 * 
 * 🎯 RECOGNITION: "Connected components" with edges given → Union-Find
 */

class UnionFind {
    constructor(n) {
        this.parent = Array(n).fill(0).map((_, i) => i);
        this.rank = new Array(n).fill(1);
        this.count = n;
    }
    
    find(x) {
        if (this.parent[x] !== x) {
            this.parent[x] = this.find(this.parent[x]);  // Path compression
        }
        return this.parent[x];
    }
    
    union(x, y) {
        let rootX = this.find(x);
        let rootY = this.find(y);
        
        if (rootX === rootY) return false;
        
        // Union by rank
        if (this.rank[rootX] < this.rank[rootY]) {
            this.parent[rootX] = rootY;
        } else if (this.rank[rootX] > this.rank[rootY]) {
            this.parent[rootY] = rootX;
        } else {
            this.parent[rootY] = rootX;
            this.rank[rootX]++;
        }
        
        this.count--;
        return true;
    }
}

function countComponents(n, edges) {
    const uf = new UnionFind(n);
    
    for (let [u, v] of edges) {
        uf.union(u, v);
    }
    
    return uf.count;
}
// Time: O(E * α(V)) where α is inverse Ackermann, Space: O(V)

// PROBLEM 11: Redundant Connection
/**
 * Find edge that creates a cycle in undirected graph.
 * 
 * 🤔 HOW TO THINK:
 * 1. Tree has n-1 edges for n nodes
 * 2. One extra edge creates cycle
 * 3. Use Union-Find: If union fails, that edge creates cycle
 * 4. Return last such edge
 * 
 * 🎯 RECOGNITION: "Find edge creating cycle" → Union-Find
 */

function findRedundantConnection(edges) {
    const uf = new UnionFind(edges.length);
    
    for (let [u, v] of edges) {
        if (!uf.union(u - 1, v - 1)) {  // 0-indexed
            return [u, v];
        }
    }
    
    return [];
}
// Time: O(E * α(V)), Space: O(V)

// PROBLEM 12: Accounts Merge (Union-Find with HashMap)
/**
 * Merge accounts belonging to same person.
 * 
 * 🤔 HOW TO THINK:
 * 1. Emails that appear in same account belong to same person
 * 2. Union emails in same account
 * 3. Group emails by their root
 * 4. Union-Find with HashMap
 * 
 * 🎯 RECOGNITION: "Merge" or "group" by common elements → Union-Find
 */

function accountsMerge(accounts) {
    const emailToName = new Map();
    const emailGraph = new Map();
    
    // Build email graph
    for (let account of accounts) {
        const name = account[0];
        const firstEmail = account[1];
        
        for (let i = 1; i < account.length; i++) {
            const email = account[i];
            emailToName.set(email, name);
            
            if (!emailGraph.has(email)) {
                emailGraph.set(email, []);
            }
            if (!emailGraph.has(firstEmail)) {
                emailGraph.set(firstEmail, []);
            }
            
            emailGraph.get(email).push(firstEmail);
            emailGraph.get(firstEmail).push(email);
        }
    }
    
    // DFS to find connected components
    const visited = new Set();
    const result = [];
    
    function dfs(email, component) {
        visited.add(email);
        component.push(email);
        
        for (let neighbor of emailGraph.get(email) || []) {
            if (!visited.has(neighbor)) {
                dfs(neighbor, component);
            }
        }
    }
    
    for (let email of emailGraph.keys()) {
        if (!visited.has(email)) {
            const component = [];
            dfs(email, component);
            component.sort();
            result.push([emailToName.get(email), ...component]);
        }
    }
    
    return result;
}
// Time: O(N * K * log(K)) where N is accounts, K is emails per account, Space: O(N*K)

module.exports = {
    numIslands,
    cloneGraph,
    canFinish,
    findOrder,
    pacificAtlantic,
    solve,
    ladderLength,
    networkDelayTime,
    findCheapestPrice,
    UnionFind,
    countComponents,
    findRedundantConnection,
    accountsMerge
};
