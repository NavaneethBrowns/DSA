/**
 * ============================================================================
 * STACK & QUEUE PROBLEMS - COMPREHENSIVE EDITION
 * ============================================================================
 * 
 * 🎯 STACK PATTERN RECOGNITION:
 * - Matching pairs (parentheses, tags)
 * - Reverse order operations
 * - Undo/redo functionality
 * - Expression evaluation
 * - Nested structures
 * - "Most recent" or "last seen" scenarios
 * 
 * 🎯 QUEUE PATTERN RECOGNITION:
 * - Level-by-level processing (BFS)
 * - First-come-first-served
 * - Sliding window with order
 * - Stream processing
 */

// ============================================================================
// STACK PROBLEMS
// ============================================================================

// PROBLEM 1: Valid Parentheses
/**
 * Check if string with (), {}, [] is valid.
 * 
 * 🤔 HOW TO THINK:
 * 1. Each closing bracket must match most recent opening bracket
 * 2. "Most recent" = LIFO = Stack!
 * 3. Algorithm: Push opening brackets, pop and match closing brackets
 * 4. Valid if: Stack empty at end, and all matches work
 * 
 * 🎯 RECOGNITION: "Matching pairs" or "balanced" = Stack
 */

function isValid(s) {
    const stack = [];
    const pairs = { ')': '(', '}': '{', ']': '[' };
    
    for (let char of s) {
        if (char === '(' || char === '{' || char === '[') {
            stack.push(char);
        } else {
            if (stack.length === 0 || stack.pop() !== pairs[char]) {
                return false;
            }
        }
    }
    
    return stack.length === 0;
}
// Time: O(n), Space: O(n)

// PROBLEM 2: Min Stack
/**
 * Design a stack that supports push, pop, top, and retrieving minimum in O(1).
 * 
 * 🤔 HOW TO THINK:
 * 1. Normal stack operations: Easy
 * 2. GetMin in O(1): Need to track minimum somehow
 * 3. Problem: When we pop minimum, how to find next minimum?
 * 4. Solution: Keep track of minimum at each level
 * 5. Two approaches: Two stacks, or stack of pairs
 * 
 * 🎯 RECOGNITION: "Track extreme value" with stack = Auxiliary stack or pairs
 */

class MinStack {
    constructor() {
        this.stack = [];
        this.minStack = [];  // Parallel stack tracking minimums
    }
    
    push(val) {
        this.stack.push(val);
        const min = this.minStack.length === 0 
            ? val 
            : Math.min(val, this.minStack[this.minStack.length - 1]);
        this.minStack.push(min);
    }
    
    pop() {
        this.stack.pop();
        this.minStack.pop();
    }
    
    top() {
        return this.stack[this.stack.length - 1];
    }
    
    getMin() {
        return this.minStack[this.minStack.length - 1];
    }
}
// All operations: O(1) time, Space: O(n)

// PROBLEM 3: Evaluate Reverse Polish Notation
/**
 * Evaluate RPN: ["2", "1", "+", "3", "*"] = ((2 + 1) * 3) = 9
 * 
 * 🤔 HOW TO THINK:
 * 1. RPN: Operators come after operands
 * 2. When we see operator, apply to most recent two numbers
 * 3. "Most recent" = Stack!
 * 4. Algorithm: Push numbers, when operator: pop two, apply, push result
 * 
 * 🎯 RECOGNITION: "Postfix/RPN evaluation" = Stack
 */

function evalRPN(tokens) {
    const stack = [];
    const ops = {
        '+': (a, b) => a + b,
        '-': (a, b) => a - b,
        '*': (a, b) => a * b,
        '/': (a, b) => Math.trunc(a / b)
    };
    
    for (let token of tokens) {
        if (token in ops) {
            let b = stack.pop();
            let a = stack.pop();
            stack.push(ops[token](a, b));
        } else {
            stack.push(parseInt(token));
        }
    }
    
    return stack[0];
}
// Time: O(n), Space: O(n)

// PROBLEM 4: Daily Temperatures
/**
 * Given temperatures, return array where answer[i] is days until warmer temperature.
 * Input: [73,74,75,71,69,72,76,73]
 * Output: [1,1,4,2,1,1,0,0]
 * 
 * 🤔 HOW TO THINK:
 * 1. For each day, need to find next warmer day
 * 2. Naive: For each day, scan forward - O(n²)
 * 3. Better: What if we process right to left?
 * 4. Keep stack of indices with decreasing temperatures
 * 5. When we see higher temp, it's answer for all lower temps in stack
 * 6. Pattern: "Next greater/smaller element"
 * 
 * 🎯 RECOGNITION: "Next greater/smaller" = Monotonic stack
 */

function dailyTemperatures(temperatures) {
    const n = temperatures.length;
    const answer = new Array(n).fill(0);
    const stack = [];  // Stack of indices
    
    for (let i = 0; i < n; i++) {
        while (stack.length > 0 && temperatures[i] > temperatures[stack[stack.length - 1]]) {
            let idx = stack.pop();
            answer[idx] = i - idx;
        }
        stack.push(i);
    }
    
    return answer;
}
// Time: O(n), Space: O(n)

// PROBLEM 5: Largest Rectangle in Histogram
/**
 * Find largest rectangle area in histogram.
 * Input: [2,1,5,6,2,3]
 * Output: 10 (width=2, height=5)
 * 
 * 🤔 HOW TO THINK:
 * 1. For each bar, if we can extend left and right, calculate area
 * 2. Can extend while adjacent bars >= current height
 * 3. Naive: For each bar, expand - O(n²)
 * 4. Insight: Use stack to track bars in increasing order
 * 5. When we see shorter bar, calculate areas for all taller bars
 * 6. Complex but powerful monotonic stack pattern
 * 
 * 🎯 RECOGNITION: "Largest/smallest in range" with constraints = Monotonic stack
 */

function largestRectangleArea(heights) {
    const stack = [];  // Indices
    let maxArea = 0;
    heights.push(0);  // Sentinel to pop all remaining
    
    for (let i = 0; i < heights.length; i++) {
        while (stack.length > 0 && heights[i] < heights[stack[stack.length - 1]]) {
            let h = heights[stack.pop()];
            let w = stack.length === 0 ? i : i - stack[stack.length - 1] - 1;
            maxArea = Math.max(maxArea, h * w);
        }
        stack.push(i);
    }
    
    return maxArea;
}
// Time: O(n), Space: O(n)

// PROBLEM 6: Decode String
/**
 * Decode string: "3[a2[c]]" = "accaccacc"
 * 
 * 🤔 HOW TO THINK:
 * 1. Nested brackets - nested structure
 * 2. Need to remember context when entering brackets
 * 3. When closing bracket, need to repeat and return to previous context
 * 4. Stack to save state before entering brackets
 * 
 * 🎯 RECOGNITION: "Nested structure" or "brackets" = Stack for context
 */

function decodeString(s) {
    const stack = [];
    let currentStr = '';
    let currentNum = 0;
    
    for (let char of s) {
        if (char >= '0' && char <= '9') {
            currentNum = currentNum * 10 + parseInt(char);
        } else if (char === '[') {
            // Save current state and reset
            stack.push([currentStr, currentNum]);
            currentStr = '';
            currentNum = 0;
        } else if (char === ']') {
            // Restore and repeat
            let [prevStr, num] = stack.pop();
            currentStr = prevStr + currentStr.repeat(num);
        } else {
            currentStr += char;
        }
    }
    
    return currentStr;
}
// Time: O(n), Space: O(n)

// PROBLEM 7: Simplify Path (Unix path)
/**
 * Simplify Unix file path.
 * Input: "/a/./b/../../c/"
 * Output: "/c"
 * 
 * 🤔 HOW TO THINK:
 * 1. "." means current directory - ignore
 * 2. ".." means parent directory - go back
 * 3. "Go back" = Remove most recent directory = Stack!
 * 4. Split by '/', process each part
 * 
 * 🎯 RECOGNITION: "Undo" or "go back" operations = Stack
 */

function simplifyPath(path) {
    const stack = [];
    const parts = path.split('/');
    
    for (let part of parts) {
        if (part === '' || part === '.') {
            continue;
        } else if (part === '..') {
            stack.pop();  // Go up one level
        } else {
            stack.push(part);
        }
    }
    
    return '/' + stack.join('/');
}
// Time: O(n), Space: O(n)

// ============================================================================
// QUEUE PROBLEMS
// ============================================================================

// PROBLEM 8: Implement Queue using Stacks
/**
 * Implement queue using only two stacks.
 * 
 * 🤔 HOW TO THINK:
 * 1. Queue: FIFO, Stack: LIFO - opposite!
 * 2. Insight: Reversing a stack gives FIFO order
 * 3. Two stacks: One for input, one for output
 * 4. When dequeue: If output empty, transfer all from input (reverses)
 * 
 * 🎯 RECOGNITION: "Implement X using Y" where opposite behavior = Use two of Y
 */

class QueueWithStacks {
    constructor() {
        this.input = [];
        this.output = [];
    }
    
    push(x) {
        this.input.push(x);
    }
    
    pop() {
        this.peek();  // Ensure output has data
        return this.output.pop();
    }
    
    peek() {
        if (this.output.length === 0) {
            while (this.input.length > 0) {
                this.output.push(this.input.pop());
            }
        }
        return this.output[this.output.length - 1];
    }
    
    empty() {
        return this.input.length === 0 && this.output.length === 0;
    }
}
// Amortized O(1) for all operations

// PROBLEM 9: Sliding Window Maximum
/**
 * Find maximum in each sliding window of size k.
 * Input: [1,3,-1,-3,5,3,6,7], k=3
 * Output: [3,3,5,5,6,7]
 * 
 * 🤔 HOW TO THINK:
 * 1. Need max of each window - naive: O(nk) scanning each window
 * 2. Observation: Elements smaller than current won't be max if current is in window
 * 3. Maintain decreasing order of useful elements
 * 4. Deque: Can remove from both ends
 * 5. Remove out-of-window indices from front, smaller elements from back
 * 
 * 🎯 RECOGNITION: "Sliding window" + "extreme value" = Monotonic deque
 */

function maxSlidingWindow(nums, k) {
    const deque = [];  // Stores indices
    const result = [];
    
    for (let i = 0; i < nums.length; i++) {
        // Remove out of window elements
        while (deque.length > 0 && deque[0] < i - k + 1) {
            deque.shift();
        }
        
        // Remove smaller elements (they won't be max)
        while (deque.length > 0 && nums[deque[deque.length - 1]] < nums[i]) {
            deque.pop();
        }
        
        deque.push(i);
        
        // Add to result once window is full
        if (i >= k - 1) {
            result.push(nums[deque[0]]);
        }
    }
    
    return result;
}
// Time: O(n), Space: O(k)

// PROBLEM 10: Design Circular Queue
/**
 * Implement circular queue with fixed size.
 * 
 * 🤔 HOW TO THINK:
 * 1. Fixed size: Array-based
 * 2. Circular: When reach end, wrap to beginning
 * 3. Need head and tail pointers
 * 4. Problem: How to distinguish full vs empty?
 * 5. Solution: Use counter, or waste one space
 * 
 * 🎯 RECOGNITION: "Circular" structure = Modulo arithmetic
 */

class CircularQueue {
    constructor(k) {
        this.queue = new Array(k);
        this.size = k;
        this.head = 0;
        this.tail = -1;
        this.count = 0;
    }
    
    enQueue(value) {
        if (this.isFull()) return false;
        this.tail = (this.tail + 1) % this.size;
        this.queue[this.tail] = value;
        this.count++;
        return true;
    }
    
    deQueue() {
        if (this.isEmpty()) return false;
        this.head = (this.head + 1) % this.size;
        this.count--;
        return true;
    }
    
    Front() {
        return this.isEmpty() ? -1 : this.queue[this.head];
    }
    
    Rear() {
        return this.isEmpty() ? -1 : this.queue[this.tail];
    }
    
    isEmpty() {
        return this.count === 0;
    }
    
    isFull() {
        return this.count === this.size;
    }
}
// All operations: O(1)

// PROBLEM 11: Number of Recent Calls (within time window)
/**
 * Count requests within last 3000ms.
 * 
 * 🤔 HOW TO THINK:
 * 1. Only care about recent requests within time window
 * 2. Old requests (> 3000ms ago) can be removed
 * 3. Queue: Add new requests, remove old ones from front
 * 4. Count = queue size
 * 
 * 🎯 RECOGNITION: "Recent" or "within time window" = Queue with cleanup
 */

class RecentCounter {
    constructor() {
        this.queue = [];
    }
    
    ping(t) {
        this.queue.push(t);
        // Remove requests older than t - 3000
        while (this.queue[0] < t - 3000) {
            this.queue.shift();
        }
        return this.queue.length;
    }
}
// Time: O(1) amortized, Space: O(W) where W is window size

// PROBLEM 12: Design Hit Counter (count hits in last 5 minutes)
/**
 * Record hits and get count of hits in last 300 seconds.
 * 
 * 🤔 HOW TO THINK:
 * 1. Similar to recent calls problem
 * 2. Queue of timestamps
 * 3. For getHits: Remove timestamps > 300 seconds old
 * 4. Optimization: Use buckets for each second (circular buffer)
 * 
 * 🎯 RECOGNITION: "Count in time window" = Queue or circular buffer
 */

class HitCounter {
    constructor() {
        this.hits = [];
    }
    
    hit(timestamp) {
        this.hits.push(timestamp);
    }
    
    getHits(timestamp) {
        // Remove hits older than 300 seconds
        while (this.hits.length > 0 && this.hits[0] <= timestamp - 300) {
            this.hits.shift();
        }
        return this.hits.length;
    }
}
// hit: O(1), getHits: O(n) but amortized O(1)

// PROBLEM 13: Task Scheduler (with cooling time)
/**
 * Schedule tasks with n intervals cooling time between same task.
 * Input: tasks = ["A","A","A","B","B","B"], n = 2
 * Output: 8 (A -> B -> idle -> A -> B -> idle -> A -> B)
 * 
 * 🤔 HOW TO THINK:
 * 1. Most frequent task dictates minimum time
 * 2. Greedy: Always schedule most frequent available task
 * 3. Use max heap to track frequencies
 * 4. Use queue to track cooling tasks
 * 5. Each cycle: Take most frequent, decrement, put in cooling
 * 
 * 🎯 RECOGNITION: "Scheduling with constraints" = Heap + queue
 */

function leastInterval(tasks, n) {
    // Count frequencies
    const freq = {};
    for (let task of tasks) {
        freq[task] = (freq[task] || 0) + 1;
    }
    
    // Max heap of frequencies
    const heap = Object.values(freq).sort((a, b) => b - a);
    const maxFreq = heap[0];
    
    // Number of tasks with max frequency
    let maxCount = 0;
    for (let f of heap) {
        if (f === maxFreq) maxCount++;
    }
    
    // Calculate minimum intervals
    const partCount = maxFreq - 1;
    const partLength = n - (maxCount - 1);
    const emptySlots = partCount * partLength;
    const availableTasks = tasks.length - maxFreq * maxCount;
    const idles = Math.max(0, emptySlots - availableTasks);
    
    return tasks.length + idles;
}
// Time: O(n), Space: O(1) - at most 26 unique tasks

// PROBLEM 14: Implement Stack using Queues
/**
 * Implement stack using queues.
 * 
 * 🤔 HOW TO THINK:
 * 1. Stack: LIFO, Queue: FIFO
 * 2. Make most recent element at front of queue
 * 3. When push: Add to queue, then rotate all other elements behind it
 * 4. Or use two queues and transfer elements
 * 
 * 🎯 RECOGNITION: Implement opposite structure = Rearrange on operations
 */

class StackWithQueue {
    constructor() {
        this.queue = [];
    }
    
    push(x) {
        this.queue.push(x);
        // Rotate queue to put new element at front
        let size = this.queue.length;
        for (let i = 0; i < size - 1; i++) {
            this.queue.push(this.queue.shift());
        }
    }
    
    pop() {
        return this.queue.shift();
    }
    
    top() {
        return this.queue[0];
    }
    
    empty() {
        return this.queue.length === 0;
    }
}
// push: O(n), others: O(1)

module.exports = {
    isValid,
    MinStack,
    evalRPN,
    dailyTemperatures,
    largestRectangleArea,
    decodeString,
    simplifyPath,
    QueueWithStacks,
    maxSlidingWindow,
    CircularQueue,
    RecentCounter,
    HitCounter,
    leastInterval,
    StackWithQueue
};
