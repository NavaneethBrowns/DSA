// Kruskal's Minimum Spanning Tree Algorithm

class DisjointSet {
  constructor(vertices) {
    this.parent = {};
    this.rank = {};
    
    for (let vertex of vertices) {
      this.parent[vertex] = vertex;
      this.rank[vertex] = 0;
    }
  }

  find(vertex) {
    if (this.parent[vertex] !== vertex) {
      this.parent[vertex] = this.find(this.parent[vertex]);
    }
    return this.parent[vertex];
  }

  union(x, y) {
    const xRoot = this.find(x);
    const yRoot = this.find(y);

    if (xRoot === yRoot) return false;

    if (this.rank[xRoot] < this.rank[yRoot]) {
      this.parent[xRoot] = yRoot;
    } else if (this.rank[xRoot] > this.rank[yRoot]) {
      this.parent[yRoot] = xRoot;
    } else {
      this.parent[yRoot] = xRoot;
      this.rank[xRoot]++;
    }

    return true;
  }
}

function kruskalMST(edges, vertices) {
  const mst = [];
  const ds = new DisjointSet(vertices);

  // Sort edges by weight
  edges.sort((a, b) => a.weight - b.weight);

  for (let edge of edges) {
    if (ds.union(edge.from, edge.to)) {
      mst.push(edge);
    }

    if (mst.length === vertices.length - 1) {
      break;
    }
  }

  return mst;
}

module.exports = kruskalMST;
