/**
 * ============================================================================
 * LINKED LIST PROBLEMS - COMPREHENSIVE EDITION
 * ============================================================================
 * 
 * 🎯 HOW TO APPROACH LINKED LIST PROBLEMS:
 * 1. Draw the problem - visualize pointers
 * 2. Consider edge cases: null, single node, two nodes
 * 3. Common patterns:
 *    - Two pointers (fast/slow, gap technique)
 *    - Dummy node to simplify edge cases
 *    - Reversing segments
 *    - Merging lists
 * 4. Watch out for: Losing references, null pointer errors
 */

// ============================================================================
// PROBLEM 1: Reverse Linked List
// ============================================================================
/**
 * Given the head of a singly linked list, reverse it and return the new head.
 * 
 * Example:
 * Input: 1 -> 2 -> 3 -> 4 -> 5
 * Output: 5 -> 4 -> 3 -> 2 -> 1
 * 
 * 🤔 HOW TO THINK:
 * 1. What does reverse mean? Each arrow should point backward
 * 2. Draw: 1->2->3 should become 1<-2<-3
 * 3. Current problem: If I change current.next, I lose rest of list
 * 4. Solution: Save next node BEFORE changing pointer
 * 5. Need THREE pointers: prev, current, next
 * 6. Pattern: prev starts as null (new tail points to null)
 * 
 * 🎯 RECOGNITION: "Reverse" anything = Think about pointers/direction
 */

class ListNode {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

// Solution 1: Iterative (Recommended)
function reverseList(head) {
    let prev = null;
    let current = head;
    
    while (current !== null) {
        let nextTemp = current.next;  // Save next before breaking link
        current.next = prev;          // Reverse the link
        prev = current;               // Move prev forward
        current = nextTemp;           // Move current forward
    }
    
    return prev;  // New head
}
// Time: O(n), Space: O(1)

// Solution 2: Recursive
function reverseListRecursive(head) {
    if (!head || !head.next) return head;
    
    let newHead = reverseListRecursive(head.next);
    head.next.next = head;  // Make next point back
    head.next = null;        // Break forward link
    
    return newHead;
}
// Time: O(n), Space: O(n) stack

// ============================================================================
// PROBLEM 2: Detect Cycle
// ============================================================================
/**
 * Determine if a linked list has a cycle.
 * 
 * 🤔 HOW TO THINK:
 * 1. Cycle means: A node's next points to a previous node
 * 2. Naive: HashSet of visited nodes - O(n) space
 * 3. Can we do better? Think: What happens if we traverse?
 * 4. With cycle: We'll loop forever
 * 5. Without cycle: We'll reach null
 * 6. Insight: Fast runner will catch slow runner if there's a cycle!
 * 7. Floyd's Tortoise and Hare algorithm
 * 
 * 🎯 RECOGNITION: "Cycle" or "loop" detection = Fast/slow pointers
 */

function hasCycle(head) {
    if (!head) return false;
    
    let slow = head;
    let fast = head;
    
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
        
        if (slow === fast) return true;
    }
    
    return false;
}
// Time: O(n), Space: O(1)

// Follow-up: Find cycle start
function detectCycle(head) {
    if (!head) return null;
    
    let slow = head, fast = head;
    let hasCycle = false;
    
    // Detect if cycle exists
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow === fast) {
            hasCycle = true;
            break;
        }
    }
    
    if (!hasCycle) return null;
    
    // Find start: Move one pointer to head, advance both at same speed
    slow = head;
    while (slow !== fast) {
        slow = slow.next;
        fast = fast.next;
    }
    
    return slow;
}

// ============================================================================
// PROBLEM 3: Middle of Linked List
// ============================================================================
/**
 * Find the middle node. If two middle nodes, return the second.
 * 
 * 🤔 HOW TO THINK:
 * 1. Naive: Count nodes, then traverse to middle - two passes
 * 2. Better: One pass solution?
 * 3. Think: When do we know we're at middle?
 * 4. Insight: If one pointer moves 2x faster, it reaches end when other is at middle
 * 5. Same fast/slow technique!
 * 
 * 🎯 RECOGNITION: "Find middle" in one pass = Fast/slow pointers
 */

function middleNode(head) {
    let slow = head;
    let fast = head;
    
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    
    return slow;
}
// Time: O(n), Space: O(1)

// ============================================================================
// PROBLEM 4: Merge Two Sorted Lists
// ============================================================================
/**
 * Merge two sorted linked lists into one sorted list.
 * 
 * 🤔 HOW TO THINK:
 * 1. Both are sorted - can we use this property?
 * 2. Similar to merge in merge sort
 * 3. Compare current nodes of both lists, take smaller
 * 4. Problem: How to handle the head?
 * 5. Solution: Dummy node trick - simplifies edge cases
 * 
 * 🎯 RECOGNITION: "Merge sorted" = Compare and pick, dummy node
 */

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
// Time: O(m+n), Space: O(1)

// ============================================================================
// PROBLEM 5: Remove Nth Node From End
// ============================================================================
/**
 * Remove the nth node from the end of list.
 * 
 * 🤔 HOW TO THINK:
 * 1. "From end" - don't know length beforehand
 * 2. Could count length first - but two passes
 * 3. One pass solution?
 * 4. Think: If two pointers are n apart, when first reaches end, second is at target
 * 5. Actually need node BEFORE target to delete
 * 6. Use dummy node to handle removing head
 * 
 * 🎯 RECOGNITION: "Nth from end" = Two pointers with gap of n
 */

function removeNthFromEnd(head, n) {
    let dummy = new ListNode(0);
    dummy.next = head;
    let first = dummy;
    let second = dummy;
    
    // Move first n+1 steps ahead
    for (let i = 0; i <= n; i++) {
        first = first.next;
    }
    
    // Move both until first reaches end
    while (first) {
        first = first.next;
        second = second.next;
    }
    
    // Delete nth node
    second.next = second.next.next;
    return dummy.next;
}
// Time: O(L), Space: O(1)

// ============================================================================
// PROBLEM 6: Palindrome Linked List
// ============================================================================
/**
 * Check if a linked list is a palindrome.
 * 
 * 🤔 HOW TO THINK:
 * 1. Palindrome: reads same forward and backward
 * 2. Naive: Copy to array, two pointers - O(n) space
 * 3. Better: Compare first half with reversed second half
 * 4. Steps: Find middle -> Reverse second half -> Compare -> Restore
 * 5. Combines two patterns: find middle + reverse
 * 
 * 🎯 RECOGNITION: "Palindrome" + linked list = Find middle + reverse second half
 */

function isPalindrome(head) {
    if (!head || !head.next) return true;
    
    // Find middle
    let slow = head, fast = head;
    while (fast.next && fast.next.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    
    // Reverse second half
    let secondHalf = reverseList(slow.next);
    let firstHalf = head;
    
    // Compare
    while (secondHalf) {
        if (firstHalf.val !== secondHalf.val) return false;
        firstHalf = firstHalf.next;
        secondHalf = secondHalf.next;
    }
    
    return true;
}
// Time: O(n), Space: O(1)

// ============================================================================
// PROBLEM 7: Intersection of Two Linked Lists
// ============================================================================
/**
 * Find the node where two singly linked lists intersect.
 * 
 * 🤔 HOW TO THINK:
 * 1. Intersection means they share nodes (same reference, not just value)
 * 2. After intersection, both lists are identical
 * 3. Problem: Lists may have different lengths before intersection
 * 4. Insight: If we align the ends, we can compare from same position
 * 5. Smart trick: When pointer reaches end, redirect to other list's head
 * 6. Both pointers travel same total distance and meet at intersection
 * 
 * 🎯 RECOGNITION: "Intersection" = Equalize lengths or two-pointer swap
 */

function getIntersectionNode(headA, headB) {
    if (!headA || !headB) return null;
    
    let pA = headA;
    let pB = headB;
    
    // When pA reaches end, redirect to headB
    // When pB reaches end, redirect to headA
    // They'll meet at intersection or both become null
    while (pA !== pB) {
        pA = pA ? pA.next : headB;
        pB = pB ? pB.next : headA;
    }
    
    return pA;
}
// Time: O(m+n), Space: O(1)

// ============================================================================
// PROBLEM 8: Remove Duplicates from Sorted List
// ============================================================================
/**
 * Remove duplicates from a sorted linked list.
 * 
 * 🤔 HOW TO THINK:
 * 1. List is SORTED - duplicates are adjacent!
 * 2. Compare current with next
 * 3. If same, skip next node
 * 4. If different, move forward
 * 
 * 🎯 RECOGNITION: "Duplicates" + "sorted" = Compare adjacent nodes
 */

function deleteDuplicates(head) {
    let current = head;
    
    while (current && current.next) {
        if (current.val === current.next.val) {
            current.next = current.next.next;  // Skip duplicate
        } else {
            current = current.next;  // Move forward
        }
    }
    
    return head;
}
// Time: O(n), Space: O(1)

// ============================================================================
// PROBLEM 9: Reorder List (L0 → Ln → L1 → Ln-1 → L2 → Ln-2 → ...)
// ============================================================================
/**
 * Reorder list: 1->2->3->4->5 becomes 1->5->2->4->3
 * 
 * 🤔 HOW TO THINK:
 * 1. Pattern: Take from start, then from end, alternating
 * 2. Can't easily access end in linked list
 * 3. Insight: What if second half was reversed?
 * 4. Then merge first half and reversed second half alternately
 * 5. Steps: Find middle -> Reverse second half -> Merge alternately
 * 
 * 🎯 RECOGNITION: Complex reordering = Break into smaller known problems
 */

function reorderList(head) {
    if (!head || !head.next) return;
    
    // Step 1: Find middle
    let slow = head, fast = head;
    while (fast.next && fast.next.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    
    // Step 2: Reverse second half
    let second = reverseList(slow.next);
    slow.next = null;  // Split list
    
    // Step 3: Merge alternately
    let first = head;
    while (second) {
        let temp1 = first.next;
        let temp2 = second.next;
        
        first.next = second;
        second.next = temp1;
        
        first = temp1;
        second = temp2;
    }
}
// Time: O(n), Space: O(1)

// ============================================================================
// PROBLEM 10: Add Two Numbers (Lists represent numbers in reverse)
// ============================================================================
/**
 * Two non-negative integers stored in reverse order. Add them.
 * Input: (2 -> 4 -> 3) + (5 -> 6 -> 4)
 * Output: 7 -> 0 -> 8  (342 + 465 = 807)
 * 
 * 🤔 HOW TO THINK:
 * 1. Reverse order means: least significant digit first
 * 2. Just like adding numbers by hand, from right to left (here left to right)
 * 3. Need to track carry
 * 4. Handle different lengths
 * 5. Don't forget final carry!
 * 
 * 🎯 RECOGNITION: "Add numbers" as lists = Simulate addition with carry
 */

function addTwoNumbers(l1, l2) {
    let dummy = new ListNode(0);
    let current = dummy;
    let carry = 0;
    
    while (l1 || l2 || carry) {
        let sum = carry;
        
        if (l1) {
            sum += l1.val;
            l1 = l1.next;
        }
        if (l2) {
            sum += l2.val;
            l2 = l2.next;
        }
        
        carry = Math.floor(sum / 10);
        current.next = new ListNode(sum % 10);
        current = current.next;
    }
    
    return dummy.next;
}
// Time: O(max(m,n)), Space: O(max(m,n))

// ============================================================================
// PROBLEM 11: Copy List with Random Pointer
// ============================================================================
/**
 * Deep copy a linked list where each node has a random pointer to any node or null.
 * 
 * 🤔 HOW TO THINK:
 * 1. Normal copy: Easy, just clone nodes and next pointers
 * 2. Problem: Random pointers reference original nodes
 * 3. Need mapping: original node -> copied node
 * 4. Solution 1: HashMap (space O(n))
 * 5. Solution 2: Interleave copied nodes (space O(1))
 * 
 * 🎯 RECOGNITION: "Deep copy" with extra pointers = Use HashMap or interleaving
 */

function copyRandomList(head) {
    if (!head) return null;
    
    let map = new Map();
    let current = head;
    
    // First pass: Create all nodes
    while (current) {
        map.set(current, new ListNode(current.val));
        current = current.next;
    }
    
    // Second pass: Assign next and random
    current = head;
    while (current) {
        let copy = map.get(current);
        copy.next = map.get(current.next) || null;
        copy.random = map.get(current.random) || null;
        current = current.next;
    }
    
    return map.get(head);
}
// Time: O(n), Space: O(n)

// ============================================================================
// PROBLEM 12: Rotate List
// ============================================================================
/**
 * Rotate list to the right by k places.
 * Input: 1->2->3->4->5, k=2
 * Output: 4->5->1->2->3
 * 
 * 🤔 HOW TO THINK:
 * 1. Rotating right by k = Moving last k nodes to front
 * 2. Need to find: (length - k)th node - the new tail
 * 3. Break link there, connect old tail to old head
 * 4. Edge case: k might be > length, use k % length
 * 5. Make it circular first, then break at right place?
 * 
 * 🎯 RECOGNITION: "Rotate" = Find new tail, make circular, break
 */

function rotateRight(head, k) {
    if (!head || !head.next || k === 0) return head;
    
    // Find length and make circular
    let length = 1;
    let tail = head;
    while (tail.next) {
        tail = tail.next;
        length++;
    }
    tail.next = head;  // Make circular
    
    // Find new tail (at length - k % length - 1)
    k = k % length;
    let stepsToNewTail = length - k;
    let newTail = head;
    for (let i = 1; i < stepsToNewTail; i++) {
        newTail = newTail.next;
    }
    
    // Break circular
    let newHead = newTail.next;
    newTail.next = null;
    
    return newHead;
}
// Time: O(n), Space: O(1)

// ============================================================================
// PROBLEM 13: Flatten Multilevel Doubly Linked List
// ============================================================================
/**
 * Flatten a multilevel doubly linked list (nodes can have child pointer).
 * 
 * 🤔 HOW TO THINK:
 * 1. Multilevel means: Node can point to a child sublist
 * 2. Need to insert child list between current and next
 * 3. Recursive or iterative?
 * 4. Iterative: When you see a child, insert entire child list there
 * 5. Find end of child list, connect to original next
 * 
 * 🎯 RECOGNITION: "Flatten" nested structure = DFS or insert sublists
 */

function flatten(head) {
    if (!head) return head;
    
    let current = head;
    
    while (current) {
        if (current.child) {
            // Save next
            let next = current.next;
            
            // Connect to child
            current.next = current.child;
            current.child.prev = current;
            current.child = null;
            
            // Find end of child list
            let tail = current.next;
            while (tail.next) {
                tail = tail.next;
            }
            
            // Connect tail to original next
            if (next) {
                tail.next = next;
                next.prev = tail;
            }
        }
        current = current.next;
    }
    
    return head;
}
// Time: O(n), Space: O(1)

// ============================================================================
// PROBLEM 14: Sort List (Merge Sort on Linked List)
// ============================================================================
/**
 * Sort a linked list in O(n log n) time and O(1) space.
 * 
 * 🤔 HOW TO THINK:
 * 1. O(n log n) sorting: Quick sort, merge sort, heap sort
 * 2. Linked list: Can't random access, so heap sort hard
 * 3. Quick sort: Harder to partition
 * 4. Merge sort: Perfect! Already know how to merge lists
 * 5. Steps: Find middle -> Sort left -> Sort right -> Merge
 * 
 * 🎯 RECOGNITION: Sort linked list = Merge sort
 */

function sortList(head) {
    if (!head || !head.next) return head;
    
    // Find middle and split
    let slow = head, fast = head, prev = null;
    while (fast && fast.next) {
        prev = slow;
        slow = slow.next;
        fast = fast.next.next;
    }
    prev.next = null;  // Split
    
    // Recursively sort both halves
    let left = sortList(head);
    let right = sortList(slow);
    
    // Merge
    return mergeTwoLists(left, right);
}
// Time: O(n log n), Space: O(log n) for recursion

// ============================================================================
// PROBLEM 15: Reverse Nodes in K-Group
// ============================================================================
/**
 * Reverse nodes in groups of k. If remaining nodes < k, leave as is.
 * Input: 1->2->3->4->5, k=3
 * Output: 3->2->1->4->5
 * 
 * 🤔 HOW TO THINK:
 * 1. Reverse in segments of k
 * 2. Need to check if k nodes available before reversing
 * 3. After reversing segment, head becomes tail, need to connect to next segment
 * 4. Use dummy node for easier head handling
 * 5. Reverse function for k nodes + main loop
 * 
 * 🎯 RECOGNITION: "Reverse in segments" = Check length, reverse, connect
 */

function reverseKGroup(head, k) {
    // Helper: Reverse k nodes starting from head
    function reverseK(head, k) {
        let prev = null, current = head;
        while (k > 0 && current) {
            let next = current.next;
            current.next = prev;
            prev = current;
            current = next;
            k--;
        }
        return prev;  // New head
    }
    
    // Check if k nodes available
    let current = head, count = 0;
    while (current && count < k) {
        current = current.next;
        count++;
    }
    if (count < k) return head;  // Not enough nodes
    
    // Reverse first k nodes
    let newHead = reverseK(head, k);
    // head is now tail of reversed segment
    head.next = reverseKGroup(current, k);  // Recursively reverse rest
    
    return newHead;
}
// Time: O(n), Space: O(n/k) for recursion

module.exports = {
    reverseList,
    hasCycle,
    detectCycle,
    middleNode,
    mergeTwoLists,
    removeNthFromEnd,
    isPalindrome,
    getIntersectionNode,
    deleteDuplicates,
    reorderList,
    addTwoNumbers,
    copyRandomList,
    rotateRight,
    flatten,
    sortList,
    reverseKGroup
};
