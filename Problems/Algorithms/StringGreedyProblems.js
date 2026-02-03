/**
 * ============================================================================
 * STRING ALGORITHM & GREEDY PROBLEMS - COMPREHENSIVE EDITION
 * ============================================================================
 */

// ============================================================================
// STRING MANIPULATION & PATTERN MATCHING
// ============================================================================

// PROBLEM 1: Longest Substring Without Repeating Characters
/**
 * Find length of longest substring without repeating characters.
 * 
 * 🤔 HOW TO THINK:
 * 1. Need to track characters in current window
 * 2. Sliding window technique
 * 3. When duplicate found, shrink window from left
 * 4. Track max length seen
 * 5. Use HashMap/Set to track characters
 * 
 * 🎯 RECOGNITION: "Longest substring" with constraint → Sliding window
 */

function lengthOfLongestSubstring(s) {
    const seen = new Map();
    let left = 0, maxLen = 0;
    
    for (let right = 0; right < s.length; right++) {
        if (seen.has(s[right])) {
            left = Math.max(left, seen.get(s[right]) + 1);
        }
        
        seen.set(s[right], right);
        maxLen = Math.max(maxLen, right - left + 1);
    }
    
    return maxLen;
}
// Time: O(n), Space: O(min(n, alphabet size))

// PROBLEM 2: Minimum Window Substring
/**
 * Find minimum window in s that contains all characters of t.
 * 
 * 🤔 HOW TO THINK:
 * 1. Need window containing all chars of t
 * 2. Expand window until valid, then shrink to minimize
 * 3. Track character counts
 * 4. Two pointers: right expands, left shrinks
 * 
 * 🎯 RECOGNITION: "Minimum window" containing something → Sliding window
 */

function minWindow(s, t) {
    if (s.length === 0 || t.length === 0) return "";
    
    const tCount = new Map();
    for (let char of t) {
        tCount.set(char, (tCount.get(char) || 0) + 1);
    }
    
    let required = tCount.size;
    let formed = 0;
    const windowCounts = new Map();
    
    let left = 0, right = 0;
    let minLen = Infinity, minLeft = 0;
    
    while (right < s.length) {
        // Expand window
        let char = s[right];
        windowCounts.set(char, (windowCounts.get(char) || 0) + 1);
        
        if (tCount.has(char) && windowCounts.get(char) === tCount.get(char)) {
            formed++;
        }
        
        // Shrink window
        while (formed === required && left <= right) {
            if (right - left + 1 < minLen) {
                minLen = right - left + 1;
                minLeft = left;
            }
            
            let leftChar = s[left];
            windowCounts.set(leftChar, windowCounts.get(leftChar) - 1);
            if (tCount.has(leftChar) && windowCounts.get(leftChar) < tCount.get(leftChar)) {
                formed--;
            }
            
            left++;
        }
        
        right++;
    }
    
    return minLen === Infinity ? "" : s.substring(minLeft, minLeft + minLen);
}
// Time: O(|S| + |T|), Space: O(|S| + |T|)

// PROBLEM 3: Group Anagrams
/**
 * Group strings that are anagrams of each other.
 * 
 * 🤔 HOW TO THINK:
 * 1. Anagrams have same characters, different order
 * 2. Use signature: sorted string or character count
 * 3. HashMap: signature -> list of strings
 * 4. Group by signature
 * 
 * 🎯 RECOGNITION: "Group by property" → HashMap with key=property
 */

function groupAnagrams(strs) {
    const groups = new Map();
    
    for (let str of strs) {
        // Create signature: sorted string
        const key = str.split('').sort().join('');
        
        if (!groups.has(key)) {
            groups.set(key, []);
        }
        groups.get(key).push(str);
    }
    
    return Array.from(groups.values());
}
// Time: O(N * K log K) where K is max string length, Space: O(N*K)

// PROBLEM 4: Valid Palindrome II
/**
 * Check if string can be palindrome after deleting at most one character.
 * 
 * 🤔 HOW TO THINK:
 * 1. Two pointers from both ends
 * 2. If mismatch, try deleting left OR right character
 * 3. Check if remaining is palindrome
 * 4. At most one deletion allowed
 * 
 * 🎯 RECOGNITION: "At most k changes" → Try all possibilities
 */

function validPalindrome(s) {
    function isPalindrome(left, right) {
        while (left < right) {
            if (s[left] !== s[right]) return false;
            left++;
            right--;
        }
        return true;
    }
    
    let left = 0, right = s.length - 1;
    
    while (left < right) {
        if (s[left] !== s[right]) {
            // Try deleting left or right
            return isPalindrome(left + 1, right) || isPalindrome(left, right - 1);
        }
        left++;
        right--;
    }
    
    return true;
}
// Time: O(n), Space: O(1)

// PROBLEM 5: Longest Repeating Character Replacement
/**
 * Longest substring with same char after replacing at most k characters.
 * 
 * 🤔 HOW TO THINK:
 * 1. Window of length L with most frequent char f needs L-f replacements
 * 2. Valid if L - f <= k
 * 3. Sliding window: Expand while valid, track max length
 * 4. Track character frequencies in window
 * 
 * 🎯 RECOGNITION: "Longest with at most k changes" → Sliding window
 */

function characterReplacement(s, k) {
    const count = new Map();
    let left = 0, maxCount = 0, maxLen = 0;
    
    for (let right = 0; right < s.length; right++) {
        count.set(s[right], (count.get(s[right]) || 0) + 1);
        maxCount = Math.max(maxCount, count.get(s[right]));
        
        // If window needs more than k replacements, shrink
        while (right - left + 1 - maxCount > k) {
            count.set(s[left], count.get(s[left]) - 1);
            left++;
        }
        
        maxLen = Math.max(maxLen, right - left + 1);
    }
    
    return maxLen;
}
// Time: O(n), Space: O(1) since at most 26 letters

// ============================================================================
// GREEDY ALGORITHM PROBLEMS
// ============================================================================

// PROBLEM 6: Jump Game
/**
 * Can reach last index? Each element is max jump length.
 * 
 * 🤔 HOW TO THINK:
 * 1. Track farthest reachable position
 * 2. At each index, update farthest with i + nums[i]
 * 3. If current index > farthest, can't reach
 * 4. Greedy: Always check if we can reach further
 * 
 * 🎯 RECOGNITION: "Can reach end" → Track reachable range greedily
 */

function canJump(nums) {
    let farthest = 0;
    
    for (let i = 0; i < nums.length; i++) {
        if (i > farthest) return false;
        farthest = Math.max(farthest, i + nums[i]);
    }
    
    return true;
}
// Time: O(n), Space: O(1)

// PROBLEM 7: Jump Game II (Minimum Jumps)
/**
 * Minimum number of jumps to reach end.
 * 
 * 🤔 HOW TO THINK:
 * 1. BFS-like approach: Process positions reachable in same #jumps
 * 2. Track current reachable end and farthest for next jump
 * 3. When reach current end, increment jumps
 * 4. Greedy: Always choose jump reaching farthest
 * 
 * 🎯 RECOGNITION: "Minimum jumps/steps" → Greedy with levels
 */

function jump(nums) {
    let jumps = 0, currentEnd = 0, farthest = 0;
    
    for (let i = 0; i < nums.length - 1; i++) {
        farthest = Math.max(farthest, i + nums[i]);
        
        if (i === currentEnd) {
            jumps++;
            currentEnd = farthest;
        }
    }
    
    return jumps;
}
// Time: O(n), Space: O(1)

// PROBLEM 8: Gas Station
/**
 * Find starting station to complete circular route.
 * 
 * 🤔 HOW TO THINK:
 * 1. If total gas < total cost, impossible
 * 2. If possible, exactly one solution exists
 * 3. Greedy: Start from each station, track remaining gas
 * 4. If run out, next start is index+1
 * 5. Key insight: If can't reach j from i, can't reach j from any between i and j
 * 
 * 🎯 RECOGNITION: "Find starting point" in cycle → Greedy with reset
 */

function canCompleteCircuit(gas, cost) {
    let totalGas = 0, totalCost = 0;
    let tank = 0, start = 0;
    
    for (let i = 0; i < gas.length; i++) {
        totalGas += gas[i];
        totalCost += cost[i];
        tank += gas[i] - cost[i];
        
        if (tank < 0) {
            start = i + 1;
            tank = 0;
        }
    }
    
    return totalGas >= totalCost ? start : -1;
}
// Time: O(n), Space: O(1)

// PROBLEM 9: Partition Labels
/**
 * Partition string so each letter appears in at most one part. Maximize parts.
 * 
 * 🤔 HOW TO THINK:
 * 1. Each char must be completely in one partition
 * 2. Track last occurrence of each character
 * 3. Current partition must extend to last occurrence of all chars seen
 * 4. When current index reaches partition end, finalize partition
 * 
 * 🎯 RECOGNITION: "Partition" with constraint → Track boundaries greedily
 */

function partitionLabels(s) {
    const lastIndex = new Map();
    
    // Record last occurrence of each character
    for (let i = 0; i < s.length; i++) {
        lastIndex.set(s[i], i);
    }
    
    const result = [];
    let start = 0, end = 0;
    
    for (let i = 0; i < s.length; i++) {
        end = Math.max(end, lastIndex.get(s[i]));
        
        if (i === end) {
            result.push(end - start + 1);
            start = i + 1;
        }
    }
    
    return result;
}
// Time: O(n), Space: O(1) since at most 26 letters

// PROBLEM 10: Non-overlapping Intervals
/**
 * Minimum intervals to remove to make rest non-overlapping.
 * 
 * 🤔 HOW TO THINK:
 * 1. Want to keep maximum non-overlapping intervals
 * 2. Sort by end time
 * 3. Greedy: Always pick interval ending earliest
 * 4. Count intervals we can keep
 * 5. Remove = total - kept
 * 
 * 🎯 RECOGNITION: "Maximum non-overlapping" → Sort by end, greedy select
 */

function eraseOverlapIntervals(intervals) {
    if (intervals.length === 0) return 0;
    
    // Sort by end time
    intervals.sort((a, b) => a[1] - b[1]);
    
    let count = 1;  // Keep first interval
    let end = intervals[0][1];
    
    for (let i = 1; i < intervals.length; i++) {
        if (intervals[i][0] >= end) {
            count++;
            end = intervals[i][1];
        }
    }
    
    return intervals.length - count;
}
// Time: O(n log n), Space: O(1)

// PROBLEM 11: Meeting Rooms
/**
 * Can attend all meetings?
 * 
 * 🤔 HOW TO THINK:
 * 1. Sort by start time
 * 2. Check if any meeting starts before previous ends
 * 3. Simple interval overlap check
 * 
 * 🎯 RECOGNITION: "Can attend all" → Sort and check overlaps
 */

function canAttendMeetings(intervals) {
    intervals.sort((a, b) => a[0] - b[0]);
    
    for (let i = 1; i < intervals.length; i++) {
        if (intervals[i][0] < intervals[i-1][1]) {
            return false;
        }
    }
    
    return true;
}
// Time: O(n log n), Space: O(1)

// PROBLEM 12: Hand of Straights
/**
 * Can rearrange cards into groups of W consecutive cards?
 * 
 * 🤔 HOW TO THINK:
 * 1. Each group needs W consecutive numbers
 * 2. Sort cards, use HashMap for counts
 * 3. Greedy: Start group from smallest available card
 * 4. Try to form W consecutive starting from it
 * 5. Repeat until all cards used or impossible
 * 
 * 🎯 RECOGNITION: "Group consecutive" → Sort, greedy group formation
 */

function isNStraightHand(hand, groupSize) {
    if (hand.length % groupSize !== 0) return false;
    
    const count = new Map();
    for (let card of hand) {
        count.set(card, (count.get(card) || 0) + 1);
    }
    
    const sorted = [...count.keys()].sort((a, b) => a - b);
    
    for (let card of sorted) {
        let freq = count.get(card);
        
        if (freq > 0) {
            // Try to form group starting with 'card'
            for (let i = 0; i < groupSize; i++) {
                let current = card + i;
                if (!count.has(current) || count.get(current) < freq) {
                    return false;
                }
                count.set(current, count.get(current) - freq);
            }
        }
    }
    
    return true;
}
// Time: O(n log n), Space: O(n)

// PROBLEM 13: Two City Scheduling
/**
 * Send n people to two cities minimizing cost. n/2 to each city.
 * 
 * 🤔 HOW TO THINK:
 * 1. If all go to city A, what's cost?
 * 2. Sending someone to B instead has refund of costsA[i] - costsB[i]
 * 3. Send n/2 people with best refunds to city B
 * 4. Sort by refund (cost difference)
 * 
 * 🎯 RECOGNITION: "Minimize cost" with "split constraint" → Sort by benefit
 */

function twoCitySchedCost(costs) {
    // Sort by benefit of sending to B instead of A
    costs.sort((a, b) => (a[1] - a[0]) - (b[1] - b[0]));
    
    let total = 0;
    const n = costs.length / 2;
    
    // Send first n to city B, rest to city A
    for (let i = 0; i < n; i++) {
        total += costs[i][1];  // City B
    }
    for (let i = n; i < costs.length; i++) {
        total += costs[i][0];  // City A
    }
    
    return total;
}
// Time: O(n log n), Space: O(1)

module.exports = {
    lengthOfLongestSubstring,
    minWindow,
    groupAnagrams,
    validPalindrome,
    characterReplacement,
    canJump,
    jump,
    canCompleteCircuit,
    partitionLabels,
    eraseOverlapIntervals,
    canAttendMeetings,
    isNStraightHand,
    twoCitySchedCost
};
