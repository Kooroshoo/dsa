---
title: DSA
date: 2026-03-01 13:19:20
background: bg-[#F0893E]
tags:
  - algorithms
  - leetcode
  - data structures
categories:
  - Interview Prep
intro: |
  Leetcode Pattern Recognition
plugins:
  - copyCode
---

## Core Strategy

### Algorithms {.col-span-2}

| Algorithm | Best For | Patterns | | | | |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hash Map** | Fast lookup and counting | <span class="pattern-link" data-algo="Seen">Seen</span><span class="pattern-problems"><a href="https://leetcode.com/problems/contains-duplicate/" target="_blank" rel="noopener">#217</a></span> | <span class="pattern-link" data-algo="Frequency">Frequency</span><span class="pattern-problems"><a href="https://leetcode.com/problems/valid-anagram/" target="_blank" rel="noopener">#242</a> <a href="https://leetcode.com/problems/group-anagrams/" target="_blank" rel="noopener">#49</a></span> | <span class="pattern-link" data-algo="Complement">Complement</span><span class="pattern-problems"><a href="https://leetcode.com/problems/two-sum/" target="_blank" rel="noopener">#1</a> <a href="https://leetcode.com/problems/subarray-sum-equals-k/" target="_blank" rel="noopener">#560</a></span> |  |  |
| **Two Pointers** | Scanning in a single pass | <span class="pattern-link" data-algo="Opposite Ends">Opposite Ends</span><span class="pattern-problems"><a href="https://leetcode.com/problems/valid-palindrome/" target="_blank" rel="noopener">#125</a> <a href="https://leetcode.com/problems/3sum/" target="_blank" rel="noopener">#15</a></span> | <span class="pattern-link" data-algo="Same Direction">Same Direction</span><span class="pattern-problems"><a href="https://leetcode.com/problems/remove-duplicates-from-sorted-array/" target="_blank" rel="noopener">#26</a></span> | <span class="pattern-link" data-algo="Sliding Window">Sliding Window</span><span class="pattern-problems"><a href="https://leetcode.com/problems/maximum-average-subarray-i/" target="_blank" rel="noopener">#643</a> <a href="https://leetcode.com/problems/longest-substring-without-repeating-characters/" target="_blank" rel="noopener">#3</a></span> | <span class="pattern-link" data-algo="Linked List Reversal">Reversal</span><span class="pattern-problems"><a href="https://leetcode.com/problems/reverse-linked-list/" target="_blank" rel="noopener">#206</a></span> | <span class="pattern-link" data-algo="Fast & Slow Pointers">Fast & Slow</span><span class="pattern-problems"><a href="https://leetcode.com/problems/linked-list-cycle/" target="_blank" rel="noopener">#141</a></span> |
| **Binary Search** | Fast search in sorted data | <span class="pattern-link" data-algo="Classic Binary Search">Classic</span><span class="pattern-problems"><a href="https://leetcode.com/problems/binary-search/" target="_blank" rel="noopener">#704</a> <a href="https://leetcode.com/problems/search-in-rotated-sorted-array/" target="_blank" rel="noopener">#33</a></span> | <span class="pattern-link" data-algo="Binary Search on Answer">On Answer</span><span class="pattern-problems"><a href="https://leetcode.com/problems/sqrtx/" target="_blank" rel="noopener">#69</a> <a href="https://leetcode.com/problems/koko-eating-bananas/" target="_blank" rel="noopener">#875</a></span> |  |  |  |
| **Stack** | Last-in, first-out processing | <span class="pattern-link" data-algo="Matching Brackets">Matching Brackets</span><span class="pattern-problems"><a href="https://leetcode.com/problems/valid-parentheses/" target="_blank" rel="noopener">#20</a></span> | <span class="pattern-link" data-algo="Monotonic Stack">Monotonic Stack</span><span class="pattern-problems"><a href="https://leetcode.com/problems/next-greater-element-i/" target="_blank" rel="noopener">#496</a> <a href="https://leetcode.com/problems/daily-temperatures/" target="_blank" rel="noopener">#739</a></span> |  |  |  |
| **DFS** | Exploring one path at a time | <span class="pattern-link" data-algo="Tree DFS">Trees</span><span class="pattern-problems"><a href="https://leetcode.com/problems/binary-tree-inorder-traversal/" target="_blank" rel="noopener">#94</a> <a href="https://leetcode.com/problems/maximum-depth-of-binary-tree/" target="_blank" rel="noopener">#104</a> <a href="https://leetcode.com/problems/invert-binary-tree/" target="_blank" rel="noopener">#226</a> <a href="https://leetcode.com/problems/path-sum/" target="_blank" rel="noopener">#112</a><br><a href="https://leetcode.com/problems/diameter-of-binary-tree/" target="_blank" rel="noopener">#543</a> <a href="https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/" target="_blank" rel="noopener">#236</a> <a href="https://leetcode.com/problems/validate-binary-search-tree/" target="_blank" rel="noopener">#98</a></span> | <span class="pattern-link" data-algo="Grid DFS">Grids</span><span class="pattern-problems"><a href="https://leetcode.com/problems/flood-fill/" target="_blank" rel="noopener">#733</a> <a href="https://leetcode.com/problems/number-of-islands/" target="_blank" rel="noopener">#200</a> <a href="https://leetcode.com/problems/max-area-of-island/" target="_blank" rel="noopener">#695</a></span> | <span class="pattern-link" data-algo="Graph DFS">Graphs</span><span class="pattern-problems"><a href="https://leetcode.com/problems/find-if-path-exists-in-graph/" target="_blank" rel="noopener">#1971</a> <a href="https://leetcode.com/problems/number-of-provinces/" target="_blank" rel="noopener">#547</a></span> | <span class="pattern-link" data-algo="Backtracking">Backtracking</span><span class="pattern-problems"><a href="https://leetcode.com/problems/subsets/" target="_blank" rel="noopener">#78</a> <a href="https://leetcode.com/problems/permutations/" target="_blank" rel="noopener">#46</a> <a href="https://leetcode.com/problems/combination-sum/" target="_blank" rel="noopener">#39</a></span> |  |
| **BFS** | Exploring one level at a time | <span class="pattern-link" data-algo="Tree BFS">Trees</span><span class="pattern-problems"><a href="https://leetcode.com/problems/average-of-levels-in-binary-tree/" target="_blank" rel="noopener">#637</a> <a href="https://leetcode.com/problems/binary-tree-level-order-traversal/" target="_blank" rel="noopener">#102</a></span> | <span class="pattern-link" data-algo="Grid BFS">Grids</span><span class="pattern-problems"><a href="https://leetcode.com/problems/flood-fill/" target="_blank" rel="noopener">#733</a> <a href="https://leetcode.com/problems/rotting-oranges/" target="_blank" rel="noopener">#994</a> <a href="https://leetcode.com/problems/shortest-path-in-binary-matrix/" target="_blank" rel="noopener">#1091</a></span> | <span class="pattern-link" data-algo="Graph BFS">Graphs</span><span class="pattern-problems"><a href="https://leetcode.com/problems/find-if-path-exists-in-graph/" target="_blank" rel="noopener">#1971</a></span> |  |  |
| **Heap** | Fast access to the smallest or largest | <span class="pattern-link" data-algo="Top K">Top K</span><span class="pattern-problems"><a href="https://leetcode.com/problems/kth-largest-element-in-a-stream/" target="_blank" rel="noopener">#703</a> <a href="https://leetcode.com/problems/kth-largest-element-in-an-array/" target="_blank" rel="noopener">#215</a></span> |  |  |  |  |
| **DP** | Reusing answers to subproblems | <span class="pattern-link" data-algo="1D DP">1D DP</span><span class="pattern-problems"><a href="https://leetcode.com/problems/climbing-stairs/" target="_blank" rel="noopener">#70</a> <a href="https://leetcode.com/problems/house-robber/" target="_blank" rel="noopener">#198</a> <a href="https://leetcode.com/problems/coin-change/" target="_blank" rel="noopener">#322</a></span> | <span class="pattern-link" data-algo="2D DP">2D DP</span><span class="pattern-problems"><a href="https://leetcode.com/problems/pascals-triangle/" target="_blank" rel="noopener">#118</a> <a href="https://leetcode.com/problems/unique-paths/" target="_blank" rel="noopener">#62</a></span> |  |  |  |

## How to Plan {.solver}

### Data :: What are you given?

**Given**

- Number | Check a guess, or build from smaller n
- Array / string | Hash map, window or pointers
- Sorted array | Halve the range (or a range of answers)
- Linked list | Move pointers; a dummy head helps
- Tree | Recurse left and right
- Graph | Visit neighbours, mark visited (grids too)
- Stack / queue | Build it with a stack or queue

### Limits :: How fast must it be?

**Size**

- Small (n ≤ 20) | 2ⁿ is OK: trying everything works
- Medium (n ≤ 10³) | n² is OK: two loops work
- Large (n > 10³) | Need n log n or n: no nested loops

**Memory**

- Linear (O(n)) | You can store what you have seen
- Constant (O(1)) | Work on the input itself

### Brute force :: What is the obvious slow solution?

**Slow way**

- Each item | One loop is enough
- Pairs | Two loops: check every pair
- Subarrays | Check every start and end
- Best sum | Biggest sum of a stretch
- Subsets | List every combination
- Ways / best | Count the ways, or find the best choice
- Top k | Sort everything, take k
- Matching | Find each item’s partner: ( ) or next bigger
- Every route | Try every route from the start

### Examples

#### Hash Map · Contains Duplicate

- **Data:** Array / string
- **Limits:** Large · Linear
- **Brute force:** Pairs
- **Plan:** <span class="pattern-link" data-algo="Hash Map">Hash Map</span> › <span class="pattern-link" data-algo="Seen">Seen</span> → add to a set, stop on a repeat · O(n)

#### Hash Map · Valid Anagram

- **Data:** Array / string
- **Limits:** Large · Linear
- **Brute force:** Pairs
- **Plan:** <span class="pattern-link" data-algo="Hash Map">Hash Map</span> › <span class="pattern-link" data-algo="Frequency">Frequency</span> → count letters in both, compare · O(n)

#### Hash Map · Group Anagrams

- **Data:** Array / string
- **Limits:** Large · Linear
- **Brute force:** Pairs
- **Plan:** <span class="pattern-link" data-algo="Hash Map">Hash Map</span> › <span class="pattern-link" data-algo="Frequency">Frequency</span> → key = sorted word, group in a map · O(n·k log k)

#### Hash Map · Two Sum

- **Data:** Array / string
- **Limits:** Large · Linear
- **Brute force:** Pairs
- **Plan:** <span class="pattern-link" data-algo="Hash Map">Hash Map</span> › <span class="pattern-link" data-algo="Complement">Complement</span> → store each number, look up target − x · O(n)

#### Hash Map · Subarray Sum Equals K

- **Data:** Array / string
- **Limits:** Large · Linear
- **Brute force:** Pairs
- **Plan:** <span class="pattern-link" data-algo="Hash Map">Hash Map</span> › <span class="pattern-link" data-algo="Complement">Complement</span> → running sum; count earlier sums equal to sum − k · O(n)

#### Two Pointers · Valid Palindrome

- **Data:** Array / string
- **Limits:** Large · Constant
- **Brute force:** Pairs
- **Plan:** <span class="pattern-link" data-algo="Two Pointers">Two Pointers</span> › <span class="pattern-link" data-algo="Opposite Ends">Opposite Ends</span> → compare from both ends, move inward · O(n)

#### Two Pointers · 3Sum

- **Data:** Array / string
- **Limits:** Large · Constant
- **Brute force:** Pairs
- **Plan:** <span class="pattern-link" data-algo="Two Pointers">Two Pointers</span> › <span class="pattern-link" data-algo="Opposite Ends">Opposite Ends</span> → sort, fix one number, two pointers for the rest · O(n²)

#### Two Pointers · Remove Duplicates from Sorted Array

- **Data:** Sorted array
- **Limits:** Large · Constant
- **Brute force:** Pairs
- **Plan:** <span class="pattern-link" data-algo="Two Pointers">Two Pointers</span> › <span class="pattern-link" data-algo="Same Direction">Same Direction</span> → slow pointer writes, fast pointer reads · O(n)

#### Two Pointers · Maximum Average Subarray I

- **Data:** Array / string
- **Limits:** Large · Constant
- **Brute force:** Subarrays
- **Plan:** <span class="pattern-link" data-algo="Two Pointers">Two Pointers</span> › <span class="pattern-link" data-algo="Sliding Window">Sliding Window</span> → add the new item, drop the oldest · O(n)

#### Two Pointers · Longest Substring Without Repeats

- **Data:** Array / string
- **Limits:** Large · Linear
- **Brute force:** Subarrays
- **Plan:** <span class="pattern-link" data-algo="Two Pointers">Two Pointers</span> › <span class="pattern-link" data-algo="Sliding Window">Sliding Window</span> → grow right, shrink left on a repeat · O(n)

#### Two Pointers · Reverse Linked List

- **Data:** Linked list
- **Limits:** Large · Constant
- **Brute force:** Each item
- **Plan:** <span class="pattern-link" data-algo="Two Pointers">Two Pointers</span> › <span class="pattern-link" data-algo="Linked List Reversal">Reversal</span> → flip each next pointer with prev and curr · O(n)

#### Two Pointers · Linked List Cycle

- **Data:** Linked list
- **Limits:** Large · Constant
- **Brute force:** Each item
- **Plan:** <span class="pattern-link" data-algo="Two Pointers">Two Pointers</span> › <span class="pattern-link" data-algo="Fast & Slow Pointers">Fast & Slow</span> → if fast meets slow, there is a cycle · O(n)

#### Binary Search · Binary Search

- **Data:** Sorted array
- **Limits:** Large · Constant
- **Brute force:** Each item
- **Plan:** <span class="pattern-link" data-algo="Binary Search">Binary Search</span> › <span class="pattern-link" data-algo="Classic Binary Search">Classic</span> → halve the range each step · O(log n)

#### Binary Search · Search in Rotated Sorted Array

- **Data:** Sorted array
- **Limits:** Large · Constant
- **Brute force:** Each item
- **Plan:** <span class="pattern-link" data-algo="Binary Search">Binary Search</span> › <span class="pattern-link" data-algo="Classic Binary Search">Classic</span> → one half is always sorted: search that half · O(log n)

#### Binary Search · Sqrt(x)

- **Data:** Sorted array
- **Limits:** Large · Constant
- **Brute force:** Each item
- **Plan:** <span class="pattern-link" data-algo="Binary Search">Binary Search</span> › <span class="pattern-link" data-algo="Binary Search on Answer">On Answer</span> → largest r with r·r ≤ x · O(log x)

#### Binary Search · Koko Eating Bananas

- **Data:** Sorted array
- **Limits:** Large · Constant
- **Brute force:** Each item
- **Plan:** <span class="pattern-link" data-algo="Binary Search">Binary Search</span> › <span class="pattern-link" data-algo="Binary Search on Answer">On Answer</span> → binary search the speed, check if she finishes in time · O(n log m)

#### Stack · Valid Parentheses

- **Data:** Array / string
- **Limits:** Large · Linear
- **Brute force:** Matching
- **Plan:** <span class="pattern-link" data-algo="Stack">Stack</span> › <span class="pattern-link" data-algo="Matching Brackets">Matching Brackets</span> → push opens, pop on the matching close · O(n)

#### Stack · Next Greater Element I

- **Data:** Array / string
- **Limits:** Medium · Linear
- **Brute force:** Matching
- **Plan:** <span class="pattern-link" data-algo="Stack">Stack</span> › <span class="pattern-link" data-algo="Monotonic Stack">Monotonic Stack</span> → stack of waiting items, pop when a bigger one arrives · O(n)

#### Stack · Daily Temperatures

- **Data:** Array / string
- **Limits:** Large · Linear
- **Brute force:** Matching
- **Plan:** <span class="pattern-link" data-algo="Stack">Stack</span> › <span class="pattern-link" data-algo="Monotonic Stack">Monotonic Stack</span> → stack of waiting days, pop when a warmer one arrives · O(n)

#### DFS · Binary Tree Inorder Traversal

- **Data:** Tree
- **Limits:** Small · Linear
- **Brute force:** Each item
- **Plan:** <span class="pattern-link" data-algo="DFS">DFS</span> › <span class="pattern-link" data-algo="Tree DFS">Trees</span> → left, then node, then right · O(n)

#### DFS · Maximum Depth of Binary Tree

- **Data:** Tree
- **Limits:** Large · Linear
- **Brute force:** Each item
- **Plan:** <span class="pattern-link" data-algo="DFS">DFS</span> › <span class="pattern-link" data-algo="Tree DFS">Trees</span> → 1 + max(depth(left), depth(right)) · O(n)

#### DFS · Invert Binary Tree

- **Data:** Tree
- **Limits:** Small · Linear
- **Brute force:** Each item
- **Plan:** <span class="pattern-link" data-algo="DFS">DFS</span> › <span class="pattern-link" data-algo="Tree DFS">Trees</span> → swap left and right at every node · O(n)

#### DFS · Path Sum

- **Data:** Tree
- **Limits:** Large · Linear
- **Brute force:** Each item
- **Plan:** <span class="pattern-link" data-algo="DFS">DFS</span> › <span class="pattern-link" data-algo="Tree DFS">Trees</span> → pass the remaining sum down, check at each leaf · O(n)

#### DFS · Diameter of Binary Tree

- **Data:** Tree
- **Limits:** Large · Linear
- **Brute force:** Each item
- **Plan:** <span class="pattern-link" data-algo="DFS">DFS</span> › <span class="pattern-link" data-algo="Tree DFS">Trees</span> → return depth, track the best left + right · O(n)

#### DFS · Lowest Common Ancestor of a Binary Tree

- **Data:** Tree
- **Limits:** Large · Linear
- **Brute force:** Each item
- **Plan:** <span class="pattern-link" data-algo="DFS">DFS</span> › <span class="pattern-link" data-algo="Tree DFS">Trees</span> → return the node where p and q are found on different sides · O(n)

#### DFS · Validate Binary Search Tree

- **Data:** Tree
- **Limits:** Large · Linear
- **Brute force:** Each item
- **Plan:** <span class="pattern-link" data-algo="DFS">DFS</span> › <span class="pattern-link" data-algo="Tree DFS">Trees</span> → pass down the allowed (low, high) range · O(n)

#### DFS · Flood Fill

- **Data:** Graph
- **Limits:** Medium · Linear
- **Brute force:** Each item
- **Plan:** <span class="pattern-link" data-algo="DFS">DFS</span> › <span class="pattern-link" data-algo="Grid DFS">Grids</span> → recolour outward from the start cell · O(m·n)

#### DFS · Number of Islands

- **Data:** Graph
- **Limits:** Large · Linear
- **Brute force:** Each item
- **Plan:** <span class="pattern-link" data-algo="DFS">DFS</span> › <span class="pattern-link" data-algo="Grid DFS">Grids</span> → flood-fill each new land cell, count the fills · O(m·n)

#### DFS · Max Area of Island

- **Data:** Graph
- **Limits:** Medium · Linear
- **Brute force:** Each item
- **Plan:** <span class="pattern-link" data-algo="DFS">DFS</span> › <span class="pattern-link" data-algo="Grid DFS">Grids</span> → DFS returns the size of each island, keep the largest · O(m·n)

#### DFS · Find if Path Exists in Graph

- **Data:** Graph
- **Limits:** Large · Linear
- **Brute force:** Each item
- **Plan:** <span class="pattern-link" data-algo="DFS">DFS</span> › <span class="pattern-link" data-algo="Graph DFS">Graphs</span> → DFS from the source, check if it reaches the destination · O(V + E)

#### DFS · Number of Provinces

- **Data:** Graph
- **Limits:** Medium · Linear
- **Brute force:** Each item
- **Plan:** <span class="pattern-link" data-algo="DFS">DFS</span> › <span class="pattern-link" data-algo="Graph DFS">Graphs</span> → count DFS starts from unvisited cities · O(n²)

#### DFS · Subsets

- **Data:** Array / string
- **Limits:** Small · Linear
- **Brute force:** Subsets
- **Plan:** <span class="pattern-link" data-algo="DFS">DFS</span> › <span class="pattern-link" data-algo="Backtracking">Backtracking</span> → take it, recurse, undo, skip it · O(2ⁿ)

#### DFS · Permutations

- **Data:** Array / string
- **Limits:** Small · Linear
- **Brute force:** Subsets
- **Plan:** <span class="pattern-link" data-algo="DFS">DFS</span> › <span class="pattern-link" data-algo="Backtracking">Backtracking</span> → pick each unused number, recurse, undo · O(n!)

#### DFS · Combination Sum

- **Data:** Array / string
- **Limits:** Small · Linear
- **Brute force:** Subsets
- **Plan:** <span class="pattern-link" data-algo="DFS">DFS</span> › <span class="pattern-link" data-algo="Backtracking">Backtracking</span> → reuse a number or move on, stop past target · O(2ᵗ)

#### BFS · Average of Levels in Binary Tree

- **Data:** Tree
- **Limits:** Large · Linear
- **Brute force:** Every route
- **Plan:** <span class="pattern-link" data-algo="BFS">BFS</span> › <span class="pattern-link" data-algo="Tree BFS">Trees</span> → queue, average each level · O(n)

#### BFS · Binary Tree Level Order Traversal

- **Data:** Tree
- **Limits:** Large · Linear
- **Brute force:** Every route
- **Plan:** <span class="pattern-link" data-algo="BFS">BFS</span> › <span class="pattern-link" data-algo="Tree BFS">Trees</span> → queue, process one level at a time · O(n)

#### BFS · Flood Fill (BFS)

- **Data:** Graph
- **Limits:** Medium · Linear
- **Brute force:** Every route
- **Plan:** <span class="pattern-link" data-algo="BFS">BFS</span> › <span class="pattern-link" data-algo="Grid BFS">Grids</span> → BFS from the start cell, recolour as you go · O(m·n)

#### BFS · Rotting Oranges

- **Data:** Graph
- **Limits:** Medium · Linear
- **Brute force:** Every route
- **Plan:** <span class="pattern-link" data-algo="BFS">BFS</span> › <span class="pattern-link" data-algo="Grid BFS">Grids</span> → start from every rotten orange, count the minutes · O(m·n)

#### BFS · Shortest Path in Binary Matrix

- **Data:** Graph
- **Limits:** Medium · Linear
- **Brute force:** Every route
- **Plan:** <span class="pattern-link" data-algo="BFS">BFS</span> › <span class="pattern-link" data-algo="Grid BFS">Grids</span> → BFS from the top-left, 8 directions, count the steps · O(n²)

#### BFS · Find if Path Exists in Graph (BFS)

- **Data:** Graph
- **Limits:** Large · Linear
- **Brute force:** Every route
- **Plan:** <span class="pattern-link" data-algo="BFS">BFS</span> › <span class="pattern-link" data-algo="Graph BFS">Graphs</span> → BFS from the source, stop at the destination · O(V + E)

#### Heap · Kth Largest Element in a Stream

- **Data:** Array / string
- **Limits:** Large · Linear
- **Brute force:** Top k
- **Plan:** <span class="pattern-link" data-algo="Heap">Heap</span> › <span class="pattern-link" data-algo="Top K">Top K</span> → min-heap of size k, the top is the answer · O(log k) per add

#### Heap · Kth Largest Element in an Array

- **Data:** Array / string
- **Limits:** Large · Linear
- **Brute force:** Top k
- **Plan:** <span class="pattern-link" data-algo="Heap">Heap</span> › <span class="pattern-link" data-algo="Top K">Top K</span> → keep a min-heap of size k · O(n log k)

#### DP · Climbing Stairs

- **Data:** Number
- **Limits:** Medium · Linear
- **Brute force:** Ways / best
- **Plan:** <span class="pattern-link" data-algo="DP">DP</span> › <span class="pattern-link" data-algo="1D DP">1D DP</span> → ways(i) = ways(i−1) + ways(i−2) · O(n)

#### DP · House Robber

- **Data:** Array / string
- **Limits:** Medium · Linear
- **Brute force:** Ways / best
- **Plan:** <span class="pattern-link" data-algo="DP">DP</span> › <span class="pattern-link" data-algo="1D DP">1D DP</span> → best(i) = max(skip, take + best(i−2)) · O(n)

#### DP · Coin Change

- **Data:** Array / string
- **Limits:** Medium · Linear
- **Brute force:** Ways / best
- **Plan:** <span class="pattern-link" data-algo="DP">DP</span> › <span class="pattern-link" data-algo="1D DP">1D DP</span> → fewest(a) = 1 + min(fewest(a − coin)) · O(n·amount)

#### DP · Pascal's Triangle

- **Data:** Number
- **Limits:** Small · Linear
- **Brute force:** Ways / best
- **Plan:** <span class="pattern-link" data-algo="DP">DP</span> › <span class="pattern-link" data-algo="2D DP">2D DP</span> → each value = the two above it · O(n²)

#### DP · Unique Paths

- **Data:** Graph
- **Limits:** Medium · Linear
- **Brute force:** Ways / best
- **Plan:** <span class="pattern-link" data-algo="DP">DP</span> › <span class="pattern-link" data-algo="2D DP">2D DP</span> → paths(r, c) = paths from above + from the left · O(m·n)


