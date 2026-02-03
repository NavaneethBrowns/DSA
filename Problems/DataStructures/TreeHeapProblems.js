/**
 * ============================================================================
 * TREE PROBLEMS (BST, Binary Trees, Heaps) - COMPREHENSIVE EDITION
 * ============================================================================
 * 
 * 🎯 TREE PATTERN RECOGNITION:
 * - "Path" problems → DFS, backtracking
 * - "Level" or "layer" → BFS, level-order traversal
 * - "Subtree" → Recursion
 * - "Ancestor" or "parent" → DFS with path tracking
 * - "Sorted" order → BST or inorder traversal
 * - "Kth smallest/largest" → BST inorder or heap
 * - "Top K" → Heap
 */

class TreeNode {
    constructor(val) {
        this.val = val;
        this.left = null;
        this.right = null;
    }
}

// ============================================================================
// BINARY TREE PROBLEMS
// ============================================================================

// PROBLEM 1: Maximum Depth of Binary Tree
/**
 * Find the maximum depth (height) of a binary tree.
 * 
 * 🤔 HOW TO THINK:
 * 1. Depth = longest path from root to leaf
 * 2. Recursive definition: max(leftDepth, rightDepth) + 1
 * 3. Base case: null node has depth 0
 * 4. Simple recursion problem
 * 
 * 🎯 RECOGNITION: "Max/min" property of tree → Recursion
 */

function maxDepth(root) {
    if (!root) return 0;
    return Math.max(maxDepth(root.left), maxDepth(root.right)) + 1;
}
// Time: O(n), Space: O(h) where h is height

// PROBLEM 2: Invert Binary Tree
/**
 * Invert a binary tree (mirror it).
 * 
 * 🤔 HOW TO THINK:
 * 1. Invert means swap left and right subtrees
 * 2. Do this recursively for all nodes
 * 3. Or iteratively with queue/stack
 * 
 * 🎯 RECOGNITION: "Swap" or "mirror" tree → Swap children recursively
 */

function invertTree(root) {
    if (!root) return null;
    
    // Swap children
    [root.left, root.right] = [root.right, root.left];
    
    // Recursively invert subtrees
    invertTree(root.left);
    invertTree(root.right);
    
    return root;
}
// Time: O(n), Space: O(h)

// PROBLEM 3: Diameter of Binary Tree
/**
 * Find the longest path between any two nodes.
 * 
 * 🤔 HOW TO THINK:
 * 1. Path can go through any node
 * 2. For each node, longest path through it = leftHeight + rightHeight
 * 3. Need to check all nodes, track maximum
 * 4. Calculate height while tracking diameter
 * 
 * 🎯 RECOGNITION: "Longest path" in tree → Height calculation with global max
 */

function diameterOfBinaryTree(root) {
    let diameter = 0;
    
    function height(node) {
        if (!node) return 0;
        
        let left = height(node.left);
        let right = height(node.right);
        
        // Update diameter
        diameter = Math.max(diameter, left + right);
        
        return Math.max(left, right) + 1;
    }
    
    height(root);
    return diameter;
}
// Time: O(n), Space: O(h)

// PROBLEM 4: Level Order Traversal
/**
 * Return level-by-level traversal as 2D array.
 * 
 * 🤔 HOW TO THINK:
 * 1. "Level" → BFS
 * 2. Need to separate levels in output
 * 3. Use queue, process entire level at once
 * 4. Track level size before processing
 * 
 * 🎯 RECOGNITION: "Level" or "layer" → BFS with level tracking
 */

function levelOrder(root) {
    if (!root) return [];
    
    const result = [];
    const queue = [root];
    
    while (queue.length > 0) {
        let levelSize = queue.length;
        let currentLevel = [];
        
        for (let i = 0; i < levelSize; i++) {
            let node = queue.shift();
            currentLevel.push(node.val);
            
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        
        result.push(currentLevel);
    }
    
    return result;
}
// Time: O(n), Space: O(n)

// PROBLEM 5: Symmetric Tree
/**
 * Check if tree is symmetric (mirror of itself).
 * 
 * 🤔 HOW TO THINK:
 * 1. Symmetric means left subtree mirrors right subtree
 * 2. Two nodes mirror if: values equal, left.left mirrors right.right, left.right mirrors right.left
 * 3. Recursive comparison of two trees
 * 
 * 🎯 RECOGNITION: "Symmetric" or "mirror" → Compare two subtrees
 */

function isSymmetric(root) {
    function isMirror(left, right) {
        if (!left && !right) return true;
        if (!left || !right) return false;
        
        return left.val === right.val
            && isMirror(left.left, right.right)
            && isMirror(left.right, right.left);
    }
    
    return isMirror(root.left, root.right);
}
// Time: O(n), Space: O(h)

// PROBLEM 6: Path Sum
/**
 * Check if there's a root-to-leaf path with given sum.
 * 
 * 🤔 HOW TO THINK:
 * 1. Need to explore all root-to-leaf paths
 * 2. Track running sum as we go down
 * 3. Leaf node: Check if sum equals target
 * 4. DFS with sum tracking
 * 
 * 🎯 RECOGNITION: "Root-to-leaf path" → DFS with accumulation
 */

function hasPathSum(root, targetSum) {
    if (!root) return false;
    
    // Leaf node
    if (!root.left && !root.right) {
        return root.val === targetSum;
    }
    
    // Recurse with reduced sum
    return hasPathSum(root.left, targetSum - root.val)
        || hasPathSum(root.right, targetSum - root.val);
}
// Time: O(n), Space: O(h)

// PROBLEM 7: Binary Tree Maximum Path Sum
/**
 * Find the maximum path sum (path can start and end anywhere).
 * 
 * 🤔 HOW TO THINK:
 * 1. Path can bend at any node
 * 2. For each node: max path through it = node + left + right
 * 3. But when returning to parent, can only use one branch
 * 4. Track global maximum while calculating max branch sum
 * 
 * 🎯 RECOGNITION: "Maximum sum path" → Calculate branch sums, track global max
 */

function maxPathSum(root) {
    let maxSum = -Infinity;
    
    function maxBranch(node) {
        if (!node) return 0;
        
        // Get max from branches (ignore negative)
        let left = Math.max(0, maxBranch(node.left));
        let right = Math.max(0, maxBranch(node.right));
        
        // Update global max (path through this node)
        maxSum = Math.max(maxSum, node.val + left + right);
        
        // Return max branch (can only use one direction)
        return node.val + Math.max(left, right);
    }
    
    maxBranch(root);
    return maxSum;
}
// Time: O(n), Space: O(h)

// PROBLEM 8: Construct Binary Tree from Preorder and Inorder
/**
 * Build tree from preorder and inorder traversal arrays.
 * 
 * 🤔 HOW TO THINK:
 * 1. Preorder: [root, left subtree, right subtree]
 * 2. Inorder: [left subtree, root, right subtree]
 * 3. First element of preorder is root
 * 4. Find root in inorder → splits into left and right
 * 5. Recursively build left and right subtrees
 * 6. Use HashMap for O(1) lookup of root in inorder
 * 
 * 🎯 RECOGNITION: "Construct tree from traversals" → Identify root, split, recurse
 */

function buildTree(preorder, inorder) {
    const inMap = new Map();
    inorder.forEach((val, idx) => inMap.set(val, idx));
    
    function build(preStart, preEnd, inStart, inEnd) {
        if (preStart > preEnd) return null;
        
        let rootVal = preorder[preStart];
        let root = new TreeNode(rootVal);
        let inRoot = inMap.get(rootVal);
        let leftSize = inRoot - inStart;
        
        root.left = build(preStart + 1, preStart + leftSize, inStart, inRoot - 1);
        root.right = build(preStart + leftSize + 1, preEnd, inRoot + 1, inEnd);
        
        return root;
    }
    
    return build(0, preorder.length - 1, 0, inorder.length - 1);
}
// Time: O(n), Space: O(n)

// PROBLEM 9: Serialize and Deserialize Binary Tree
/**
 * Convert tree to string and back.
 * 
 * 🤔 HOW TO THINK:
 * 1. Need to capture structure, not just values
 * 2. Use delimiter and null markers
 * 3. Preorder traversal works well
 * 4. Serialize: Preorder with nulls marked
 * 5. Deserialize: Rebuild using same preorder
 * 
 * 🎯 RECOGNITION: "Serialize" tree → Traversal with structure markers
 */

function serialize(root) {
    if (!root) return 'null';
    return root.val + ',' + serialize(root.left) + ',' + serialize(root.right);
}

function deserialize(data) {
    const values = data.split(',');
    let index = 0;
    
    function build() {
        if (values[index] === 'null') {
            index++;
            return null;
        }
        
        let node = new TreeNode(parseInt(values[index++]));
        node.left = build();
        node.right = build();
        return node;
    }
    
    return build();
}
// Time: O(n), Space: O(n)

// PROBLEM 10: Lowest Common Ancestor
/**
 * Find LCA of two nodes in binary tree.
 * 
 * 🤔 HOW TO THINK:
 * 1. LCA: Deepest node that's ancestor of both
 * 2. If node is one of targets, it's in the path
 * 3. If both targets found in different subtrees, current node is LCA
 * 4. Recursive: Check left and right, if both return non-null, current is LCA
 * 
 * 🎯 RECOGNITION: "Common ancestor" → Postorder, check both subtrees
 */

function lowestCommonAncestor(root, p, q) {
    if (!root || root === p || root === q) return root;
    
    let left = lowestCommonAncestor(root.left, p, q);
    let right = lowestCommonAncestor(root.right, p, q);
    
    if (left && right) return root;  // Found in different subtrees
    return left || right;  // Return whichever is non-null
}
// Time: O(n), Space: O(h)

// ============================================================================
// BINARY SEARCH TREE PROBLEMS
// ============================================================================

// PROBLEM 11: Validate BST
/**
 * Check if a binary tree is a valid BST.
 * 
 * 🤔 HOW TO THINK:
 * 1. BST property: left < node < right
 * 2. But it's not enough to just check immediate children!
 * 3. ALL nodes in left subtree must be < root
 * 4. ALL nodes in right subtree must be > root
 * 5. Track valid range for each node
 * 6. Or: Inorder traversal should be strictly increasing
 * 
 * 🎯 RECOGNITION: "Validate BST" → Range validation or inorder check
 */

// Solution 1: Range validation
function isValidBST(root) {
    function validate(node, min, max) {
        if (!node) return true;
        
        if (node.val <= min || node.val >= max) return false;
        
        return validate(node.left, min, node.val)
            && validate(node.right, node.val, max);
    }
    
    return validate(root, -Infinity, Infinity);
}
// Time: O(n), Space: O(h)

// Solution 2: Inorder traversal
function isValidBST2(root) {
    let prev = -Infinity;
    
    function inorder(node) {
        if (!node) return true;
        
        if (!inorder(node.left)) return false;
        
        if (node.val <= prev) return false;
        prev = node.val;
        
        return inorder(node.right);
    }
    
    return inorder(root);
}

// PROBLEM 12: Kth Smallest Element in BST
/**
 * Find kth smallest element in BST.
 * 
 * 🤔 HOW TO THINK:
 * 1. BST inorder traversal gives sorted order
 * 2. Kth smallest = kth element in inorder
 * 3. Can stop early once we've seen k elements
 * 4. Optimization: Keep counter
 * 
 * 🎯 RECOGNITION: "Kth smallest" in BST → Inorder traversal
 */

function kthSmallest(root, k) {
    let count = 0;
    let result = null;
    
    function inorder(node) {
        if (!node || result !== null) return;
        
        inorder(node.left);
        
        count++;
        if (count === k) {
            result = node.val;
            return;
        }
        
        inorder(node.right);
    }
    
    inorder(root);
    return result;
}
// Time: O(k) best case, O(n) worst, Space: O(h)

// PROBLEM 13: Convert Sorted Array to BST
/**
 * Convert sorted array to height-balanced BST.
 * 
 * 🤔 HOW TO THINK:
 * 1. Balanced BST: Heights differ by at most 1
 * 2. Middle element should be root (balanced)
 * 3. Left half becomes left subtree, right half becomes right subtree
 * 4. Recursive: Pick middle, recurse on both halves
 * 
 * 🎯 RECOGNITION: "Sorted array to BST" → Pick middle as root
 */

function sortedArrayToBST(nums) {
    function buildBST(left, right) {
        if (left > right) return null;
        
        let mid = Math.floor((left + right) / 2);
        let node = new TreeNode(nums[mid]);
        
        node.left = buildBST(left, mid - 1);
        node.right = buildBST(mid + 1, right);
        
        return node;
    }
    
    return buildBST(0, nums.length - 1);
}
// Time: O(n), Space: O(log n)

// PROBLEM 14: BST Iterator
/**
 * Implement iterator for BST (inorder traversal).
 * 
 * 🤔 HOW TO THINK:
 * 1. Inorder: Left -> Node -> Right
 * 2. Need next() and hasNext() in O(1) average
 * 3. Can't just do full inorder and store (defeats purpose)
 * 4. Use stack to simulate inorder
 * 5. Push all left nodes initially
 * 6. On next(): Pop, push right's left nodes
 * 
 * 🎯 RECOGNITION: "Iterator" for BST → Stack-based inorder
 */

class BSTIterator {
    constructor(root) {
        this.stack = [];
        this.pushLeft(root);
    }
    
    pushLeft(node) {
        while (node) {
            this.stack.push(node);
            node = node.left;
        }
    }
    
    next() {
        let node = this.stack.pop();
        this.pushLeft(node.right);
        return node.val;
    }
    
    hasNext() {
        return this.stack.length > 0;
    }
}
// Time: O(1) average, Space: O(h)

// ============================================================================
// HEAP PROBLEMS
// ============================================================================

// PROBLEM 15: Kth Largest Element in Array
/**
 * Find kth largest element.
 * 
 * 🤔 HOW TO THINK:
 * 1. Naive: Sort, return [n-k] → O(n log n)
 * 2. Better: Min heap of size k
 * 3. Keep k largest elements, top is kth largest
 * 4. Or: Quickselect → O(n) average
 * 
 * 🎯 RECOGNITION: "Kth largest" → Min heap of size k, or quickselect
 */

// Solution 1: Min Heap approach
class MinHeap {
    constructor() {
        this.heap = [];
    }
    
    push(val) {
        this.heap.push(val);
        this.bubbleUp();
    }
    
    pop() {
        if (this.size() === 1) return this.heap.pop();
        let min = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.bubbleDown();
        return min;
    }
    
    peek() {
        return this.heap[0];
    }
    
    size() {
        return this.heap.length;
    }
    
    bubbleUp() {
        let idx = this.heap.length - 1;
        while (idx > 0) {
            let parentIdx = Math.floor((idx - 1) / 2);
            if (this.heap[idx] >= this.heap[parentIdx]) break;
            [this.heap[idx], this.heap[parentIdx]] = [this.heap[parentIdx], this.heap[idx]];
            idx = parentIdx;
        }
    }
    
    bubbleDown() {
        let idx = 0;
        while (true) {
            let smallest = idx;
            let left = 2 * idx + 1;
            let right = 2 * idx + 2;
            
            if (left < this.heap.length && this.heap[left] < this.heap[smallest]) {
                smallest = left;
            }
            if (right < this.heap.length && this.heap[right] < this.heap[smallest]) {
                smallest = right;
            }
            
            if (smallest === idx) break;
            
            [this.heap[idx], this.heap[smallest]] = [this.heap[smallest], this.heap[idx]];
            idx = smallest;
        }
    }
}

function findKthLargest(nums, k) {
    const heap = new MinHeap();
    
    for (let num of nums) {
        heap.push(num);
        if (heap.size() > k) {
            heap.pop();
        }
    }
    
    return heap.peek();
}
// Time: O(n log k), Space: O(k)

// PROBLEM 16: Top K Frequent Elements
/**
 * Find k most frequent elements.
 * 
 * 🤔 HOW TO THINK:
 * 1. Need frequencies first → HashMap
 * 2. Then find k largest frequencies
 * 3. Min heap of size k (by frequency)
 * 4. Or: Bucket sort by frequency → O(n)
 * 
 * 🎯 RECOGNITION: "Top K" by some metric → Heap or bucket sort
 */

function topKFrequent(nums, k) {
    // Count frequencies
    const freq = new Map();
    for (let num of nums) {
        freq.set(num, (freq.get(num) || 0) + 1);
    }
    
    // Bucket sort: index = frequency
    const buckets = Array(nums.length + 1).fill(null).map(() => []);
    for (let [num, count] of freq) {
        buckets[count].push(num);
    }
    
    // Collect k most frequent
    const result = [];
    for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
        result.push(...buckets[i]);
    }
    
    return result.slice(0, k);
}
// Time: O(n), Space: O(n)

// PROBLEM 17: Merge K Sorted Lists
/**
 * Merge k sorted linked lists.
 * 
 * 🤔 HOW TO THINK:
 * 1. Like merge sort, but k lists instead of 2
 * 2. Need to repeatedly pick smallest head
 * 3. Min heap of list heads → O(n log k)
 * 4. Or: Merge pairs recursively → O(n log k)
 * 
 * 🎯 RECOGNITION: "Merge k" things → Min heap for selection
 */

function mergeKLists(lists) {
    // Using merge pairs approach
    if (lists.length === 0) return null;
    
    while (lists.length > 1) {
        let merged = [];
        for (let i = 0; i < lists.length; i += 2) {
            let l1 = lists[i];
            let l2 = i + 1 < lists.length ? lists[i + 1] : null;
            merged.push(mergeTwoLists(l1, l2));
        }
        lists = merged;
    }
    
    return lists[0];
}

function mergeTwoLists(l1, l2) {
    let dummy = new ListNode(0);
    let current = dummy;
    
    while (l1 && l2) {
        if (l1.val <= l2.val) {
            current.next = l1;
            l1 = l1.next;
        } else {
            current.next = l2;
            l2 = l2.next;
        }
        current = current.next;
    }
    
    current.next = l1 || l2;
    return dummy.next;
}
// Time: O(n log k), Space: O(1)

// PROBLEM 18: Find Median from Data Stream
/**
 * Design structure to find median from a stream of numbers.
 * 
 * 🤔 HOW TO THINK:
 * 1. Median: Middle element(s) when sorted
 * 2. Keep track of lower half and upper half
 * 3. Use two heaps: Max heap for lower half, min heap for upper half
 * 4. Balance heaps so sizes differ by at most 1
 * 5. Median is at heap tops
 * 
 * 🎯 RECOGNITION: "Median" in stream → Two heaps
 */

class MedianFinder {
    constructor() {
        this.maxHeap = [];  // Lower half (negate for max heap)
        this.minHeap = new MinHeap();  // Upper half
    }
    
    addNum(num) {
        // Add to max heap (lower half)
        this.maxHeap.push(-num);
        this.maxHeapBubbleUp();
        
        // Balance: Move largest from lower to upper
        let max = -this.maxHeap[0];
        this.maxHeap[0] = this.maxHeap.pop();
        this.maxHeapBubbleDown();
        this.minHeap.push(max);
        
        // Ensure max heap size >= min heap size
        if (this.maxHeap.length < this.minHeap.size()) {
            let min = this.minHeap.pop();
            this.maxHeap.push(-min);
            this.maxHeapBubbleUp();
        }
    }
    
    findMedian() {
        if (this.maxHeap.length > this.minHeap.size()) {
            return -this.maxHeap[0];
        }
        return (-this.maxHeap[0] + this.minHeap.peek()) / 2;
    }
    
    maxHeapBubbleUp() {
        let idx = this.maxHeap.length - 1;
        while (idx > 0) {
            let parent = Math.floor((idx - 1) / 2);
            if (this.maxHeap[idx] >= this.maxHeap[parent]) break;
            [this.maxHeap[idx], this.maxHeap[parent]] = [this.maxHeap[parent], this.maxHeap[idx]];
            idx = parent;
        }
    }
    
    maxHeapBubbleDown() {
        let idx = 0;
        while (true) {
            let smallest = idx;
            let left = 2 * idx + 1;
            let right = 2 * idx + 2;
            
            if (left < this.maxHeap.length && this.maxHeap[left] < this.maxHeap[smallest]) {
                smallest = left;
            }
            if (right < this.maxHeap.length && this.maxHeap[right] < this.maxHeap[smallest]) {
                smallest = right;
            }
            
            if (smallest === idx) break;
            
            [this.maxHeap[idx], this.maxHeap[smallest]] = [this.maxHeap[smallest], this.maxHeap[idx]];
            idx = smallest;
        }
    }
}
// addNum: O(log n), findMedian: O(1)

module.exports = {
    TreeNode,
    maxDepth,
    invertTree,
    diameterOfBinaryTree,
    levelOrder,
    isSymmetric,
    hasPathSum,
    maxPathSum,
    buildTree,
    serialize,
    deserialize,
    lowestCommonAncestor,
    isValidBST,
    kthSmallest,
    sortedArrayToBST,
    BSTIterator,
    findKthLargest,
    topKFrequent,
    mergeKLists,
    MedianFinder,
    MinHeap
};
