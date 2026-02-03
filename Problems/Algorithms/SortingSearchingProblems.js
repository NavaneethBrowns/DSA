/**
 * ============================================================================
 * SORTING & SEARCHING PROBLEMS - COMPREHENSIVE EDITION
 * ============================================================================
 * 
 * 🎯 SORTING PATTERN RECOGNITION:
 * - "Arrange/Order" → Sorting
 * - "Relative order" → Stability matters
 * - "Limited range" → Count/Radix sort
 * - "Nearly sorted" → Insertion sort
 * - "Find kth element" → Quickselect, not full sort
 * 
 * 🎯 SEARCHING PATTERN RECOGNITION:
 * - "Sorted array" → Binary search
 * - "Minimum/Maximum satisfying condition" → Binary search on answer
 * - "Find peak/valley" → Binary search variant
 * - "Rotated sorted" → Modified binary search
 */

// ============================================================================
// SORTING PROBLEMS
// ============================================================================

// PROBLEM 1: Sort Colors (Dutch National Flag)
/**
 * Sort array with only 0s, 1s, 2s in-place.
 * 
 * 🤔 HOW TO THINK:
 * 1. Only 3 values → Can do better than O(n log n)
 * 2. Count sort works → O(n) but two passes
 * 3. One pass solution? Think partitioning
 * 4. Three-way partitioning: 0s left, 2s right, 1s middle
 * 5. Dutch National Flag problem
 * 
 * 🎯 RECOGNITION: "Sort" with limited values → Counting or partitioning
 */

function sortColors(nums) {
    let low = 0, mid = 0, high = nums.length - 1;
    
    while (mid <= high) {
        if (nums[mid] === 0) {
            [nums[low], nums[mid]] = [nums[mid], nums[low]];
            low++;
            mid++;
        } else if (nums[mid] === 1) {
            mid++;
        } else {  // nums[mid] === 2
            [nums[mid], nums[high]] = [nums[high], nums[mid]];
            high--;
        }
    }
}
// Time: O(n), Space: O(1)

// PROBLEM 2: Merge Intervals
/**
 * Merge overlapping intervals.
 * Input: [[1,3],[2,6],[8,10],[15,18]]
 * Output: [[1,6],[8,10],[15,18]]
 * 
 * 🤔 HOW TO THINK:
 * 1. Overlapping intervals: Hard to detect when unsorted
 * 2. Sort by start time → Adjacent intervals can be checked
 * 3. Iterate: If current overlaps with last merged, merge them
 * 4. Otherwise, add current as new interval
 * 
 * 🎯 RECOGNITION: "Merge" intervals → Sort first
 */

function merge(intervals) {
    if (intervals.length === 0) return [];
    
    // Sort by start time
    intervals.sort((a, b) => a[0] - b[0]);
    
    const merged = [intervals[0]];
    
    for (let i = 1; i < intervals.length; i++) {
        let last = merged[merged.length - 1];
        let current = intervals[i];
        
        if (current[0] <= last[1]) {
            // Overlap: merge
            last[1] = Math.max(last[1], current[1]);
        } else {
            // No overlap: add new
            merged.push(current);
        }
    }
    
    return merged;
}
// Time: O(n log n), Space: O(1) ignoring output

// PROBLEM 3: Insert Interval
/**
 * Insert new interval and merge if necessary.
 * 
 * 🤔 HOW TO THINK:
 * 1. Array is sorted
 * 2. Three parts: Before new interval, overlapping with new, after new
 * 3. Add non-overlapping before
 * 4. Merge all overlapping
 * 5. Add non-overlapping after
 * 
 * 🎯 RECOGNITION: Insert into sorted with merging → Three-part processing
 */

function insert(intervals, newInterval) {
    const result = [];
    let i = 0;
    
    // Add all intervals before newInterval
    while (i < intervals.length && intervals[i][1] < newInterval[0]) {
        result.push(intervals[i]);
        i++;
    }
    
    // Merge overlapping intervals
    while (i < intervals.length && intervals[i][0] <= newInterval[1]) {
        newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
        newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
        i++;
    }
    result.push(newInterval);
    
    // Add remaining intervals
    while (i < intervals.length) {
        result.push(intervals[i]);
        i++;
    }
    
    return result;
}
// Time: O(n), Space: O(1)

// PROBLEM 4: Meeting Rooms II (Minimum Conference Rooms)
/**
 * Find minimum number of conference rooms required.
 * 
 * 🤔 HOW TO THINK:
 * 1. Need to know max concurrent meetings
 * 2. Sort start times and end times separately
 * 3. When meeting starts, need room (count++)
 * 4. When meeting ends, free room (count--)
 * 5. Track maximum count
 * 6. Two pointer technique
 * 
 * 🎯 RECOGNITION: "Max concurrent" → Sort starts and ends separately
 */

function minMeetingRooms(intervals) {
    if (intervals.length === 0) return 0;
    
    const starts = intervals.map(i => i[0]).sort((a, b) => a - b);
    const ends = intervals.map(i => i[1]).sort((a, b) => a - b);
    
    let rooms = 0, maxRooms = 0;
    let startPtr = 0, endPtr = 0;
    
    while (startPtr < intervals.length) {
        if (starts[startPtr] < ends[endPtr]) {
            rooms++;
            startPtr++;
        } else {
            rooms--;
            endPtr++;
        }
        maxRooms = Math.max(maxRooms, rooms);
    }
    
    return maxRooms;
}
// Time: O(n log n), Space: O(n)

// PROBLEM 5: Largest Number
/**
 * Arrange numbers to form largest possible number.
 * Input: [3, 30, 34, 5, 9]
 * Output: "9534330"
 * 
 * 🤔 HOW TO THINK:
 * 1. Need custom sort order
 * 2. For two numbers a and b, compare ab vs ba
 * 3. If ab > ba, a should come first
 * 4. Convert to strings for comparison
 * 5. Edge case: All zeros
 * 
 * 🎯 RECOGNITION: "Arrange to form largest/smallest" → Custom comparator
 */

function largestNumber(nums) {
    // Convert to strings
    const strs = nums.map(n => n.toString());
    
    // Custom sort
    strs.sort((a, b) => {
        let order1 = a + b;
        let order2 = b + a;
        return order2.localeCompare(order1);  // Descending
    });
    
    // Handle all zeros
    if (strs[0] === '0') return '0';
    
    return strs.join('');
}
// Time: O(n log n), Space: O(n)

// ============================================================================
// BINARY SEARCH PROBLEMS
// ============================================================================

// PROBLEM 6: First and Last Position in Sorted Array
/**
 * Find starting and ending position of target in sorted array.
 * 
 * 🤔 HOW TO THINK:
 * 1. Sorted array → Binary search
 * 2. Need leftmost and rightmost occurrence
 * 3. Two binary searches: One for left boundary, one for right
 * 4. Modify binary search to continue even after finding target
 * 
 * 🎯 RECOGNITION: "Find boundaries" in sorted → Modified binary search
 */

function searchRange(nums, target) {
    function findBoundary(isLeft) {
        let left = 0, right = nums.length - 1;
        let boundary = -1;
        
        while (left <= right) {
            let mid = Math.floor((left + right) / 2);
            
            if (nums[mid] === target) {
                boundary = mid;
                if (isLeft) {
                    right = mid - 1;  // Search left half
                } else {
                    left = mid + 1;   // Search right half
                }
            } else if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        
        return boundary;
    }
    
    return [findBoundary(true), findBoundary(false)];
}
// Time: O(log n), Space: O(1)

// PROBLEM 7: Search in Rotated Sorted Array
/**
 * Search in rotated sorted array (no duplicates).
 * Input: [4,5,6,7,0,1,2], target = 0
 * Output: 4
 * 
 * 🤔 HOW TO THINK:
 * 1. Array is sorted but rotated once
 * 2. Binary search still applicable with modification
 * 3. Key insight: One half is always sorted
 * 4. Check which half is sorted, then check if target is in that range
 * 5. If yes, search that half; otherwise search other half
 * 
 * 🎯 RECOGNITION: "Rotated sorted array" → Modified binary search
 */

function search(nums, target) {
    let left = 0, right = nums.length - 1;
    
    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        
        if (nums[mid] === target) return mid;
        
        // Determine which half is sorted
        if (nums[left] <= nums[mid]) {
            // Left half is sorted
            if (nums[left] <= target && target < nums[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        } else {
            // Right half is sorted
            if (nums[mid] < target && target <= nums[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }
    
    return -1;
}
// Time: O(log n), Space: O(1)

// PROBLEM 8: Find Minimum in Rotated Sorted Array
/**
 * Find minimum element in rotated sorted array.
 * 
 * 🤔 HOW TO THINK:
 * 1. Minimum is the rotation point
 * 2. Binary search: Compare mid with right
 * 3. If mid > right: Minimum is in right half
 * 4. If mid < right: Minimum is in left half (or mid itself)
 * 
 * 🎯 RECOGNITION: "Find min/max" in rotated → Binary search
 */

function findMin(nums) {
    let left = 0, right = nums.length - 1;
    
    while (left < right) {
        let mid = Math.floor((left + right) / 2);
        
        if (nums[mid] > nums[right]) {
            left = mid + 1;  // Min is in right half
        } else {
            right = mid;  // Min is in left half or mid
        }
    }
    
    return nums[left];
}
// Time: O(log n), Space: O(1)

// PROBLEM 9: Search 2D Matrix
/**
 * Search in matrix where rows and columns are sorted.
 * 
 * 🤔 HOW TO THINK:
 * 1. Each row sorted, first element of each row > last of previous
 * 2. Treat as flat sorted array
 * 3. Binary search with index mapping
 * 4. mid in 1D → [mid/cols][mid%cols] in 2D
 * 
 * 🎯 RECOGNITION: "Search in sorted 2D" → Flatten and binary search
 */

function searchMatrix(matrix, target) {
    if (matrix.length === 0) return false;
    
    let rows = matrix.length;
    let cols = matrix[0].length;
    let left = 0, right = rows * cols - 1;
    
    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        let midVal = matrix[Math.floor(mid / cols)][mid % cols];
        
        if (midVal === target) return true;
        if (midVal < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    
    return false;
}
// Time: O(log(m*n)), Space: O(1)

// PROBLEM 10: Find Peak Element
/**
 * Find a peak element (greater than neighbors).
 * 
 * 🤔 HOW TO THINK:
 * 1. Naive: Linear scan → O(n)
 * 2. Binary search: Always move toward higher neighbor
 * 3. If mid < mid+1, peak is on right
 * 4. Otherwise, peak is on left (or mid itself)
 * 5. Works because going uphill guarantees peak
 * 
 * 🎯 RECOGNITION: "Find peak" → Binary search toward higher
 */

function findPeakElement(nums) {
    let left = 0, right = nums.length - 1;
    
    while (left < right) {
        let mid = Math.floor((left + right) / 2);
        
        if (nums[mid] < nums[mid + 1]) {
            left = mid + 1;  // Go right
        } else {
            right = mid;  // Go left
        }
    }
    
    return left;
}
// Time: O(log n), Space: O(1)

// PROBLEM 11: Koko Eating Bananas
/**
 * Find minimum eating speed to finish all piles within h hours.
 * 
 * 🤔 HOW TO THINK:
 * 1. Speed range: 1 to max(piles)
 * 2. Check if speed k works: Sum up hours needed
 * 3. Minimum k that works → Binary search on answer!
 * 4. Search space: speed values
 * 5. Monotonic property: If speed k works, k+1 also works
 * 
 * 🎯 RECOGNITION: "Minimum value satisfying condition" → Binary search on answer
 */

function minEatingSpeed(piles, h) {
    function canFinish(speed) {
        let hours = 0;
        for (let pile of piles) {
            hours += Math.ceil(pile / speed);
        }
        return hours <= h;
    }
    
    let left = 1;
    let right = Math.max(...piles);
    
    while (left < right) {
        let mid = Math.floor((left + right) / 2);
        
        if (canFinish(mid)) {
            right = mid;  // Try smaller speed
        } else {
            left = mid + 1;  // Need faster speed
        }
    }
    
    return left;
}
// Time: O(n log m) where m is max pile size, Space: O(1)

// PROBLEM 12: Capacity To Ship Packages Within D Days
/**
 * Find minimum ship capacity to ship all packages within D days.
 * 
 * 🤔 HOW TO THINK:
 * 1. Binary search on answer pattern again
 * 2. Capacity range: max(weights) to sum(weights)
 * 3. Check if capacity works: Simulate shipping
 * 4. Find minimum capacity that works
 * 
 * 🎯 RECOGNITION: "Minimum capacity/value" with constraint → Binary search on answer
 */

function shipWithinDays(weights, days) {
    function canShip(capacity) {
        let daysNeeded = 1;
        let currentWeight = 0;
        
        for (let weight of weights) {
            if (currentWeight + weight > capacity) {
                daysNeeded++;
                currentWeight = 0;
            }
            currentWeight += weight;
        }
        
        return daysNeeded <= days;
    }
    
    let left = Math.max(...weights);
    let right = weights.reduce((a, b) => a + b, 0);
    
    while (left < right) {
        let mid = Math.floor((left + right) / 2);
        
        if (canShip(mid)) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    
    return left;
}
// Time: O(n log(sum)), Space: O(1)

// PROBLEM 13: Median of Two Sorted Arrays
/**
 * Find median of two sorted arrays in O(log(m+n)).
 * 
 * 🤔 HOW TO THINK:
 * 1. Naive: Merge and find median → O(m+n)
 * 2. Better: Binary search on partition
 * 3. Partition both arrays such that left half has same size as right
 * 4. All elements in left <= all in right
 * 5. Median is at partition boundary
 * 6. Complex but powerful technique
 * 
 * 🎯 RECOGNITION: "Median of sorted arrays" → Binary search on partition
 */

function findMedianSortedArrays(nums1, nums2) {
    // Ensure nums1 is shorter
    if (nums1.length > nums2.length) {
        [nums1, nums2] = [nums2, nums1];
    }
    
    let m = nums1.length, n = nums2.length;
    let left = 0, right = m;
    
    while (left <= right) {
        let partition1 = Math.floor((left + right) / 2);
        let partition2 = Math.floor((m + n + 1) / 2) - partition1;
        
        let maxLeft1 = partition1 === 0 ? -Infinity : nums1[partition1 - 1];
        let minRight1 = partition1 === m ? Infinity : nums1[partition1];
        
        let maxLeft2 = partition2 === 0 ? -Infinity : nums2[partition2 - 1];
        let minRight2 = partition2 === n ? Infinity : nums2[partition2];
        
        if (maxLeft1 <= minRight2 && maxLeft2 <= minRight1) {
            // Found correct partition
            if ((m + n) % 2 === 0) {
                return (Math.max(maxLeft1, maxLeft2) + Math.min(minRight1, minRight2)) / 2;
            } else {
                return Math.max(maxLeft1, maxLeft2);
            }
        } else if (maxLeft1 > minRight2) {
            right = partition1 - 1;
        } else {
            left = partition1 + 1;
        }
    }
}
// Time: O(log(min(m,n))), Space: O(1)

module.exports = {
    sortColors,
    merge,
    insert,
    minMeetingRooms,
    largestNumber,
    searchRange,
    search,
    findMin,
    searchMatrix,
    findPeakElement,
    minEatingSpeed,
    shipWithinDays,
    findMedianSortedArrays
};
