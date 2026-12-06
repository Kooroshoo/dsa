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
| **Binary Search** | Fast search in sorted data | <span class="pattern-link" data-algo="Classic Binary Search">Classic</span><span class="pattern-problems"><a href="https://leetcode.com/problems/binary-search/" target="_blank" rel="noopener">#704</a> <a href="https://leetcode.com/problems/search-in-rotated-sorted-array/" target="_blank" rel="noopener">#33</a></span> | <span class="pattern-link" data-algo="Binary Search on Answer">On Answer</span><span class="pattern-problems"><a href="https://leetcode.com/problems/sqrtx/" target="_blank" rel="noopener">#69</a></span> |  |  |  |
| **Stack** | Last-in, first-out processing | <span class="pattern-link" data-algo="Matching Brackets">Matching Brackets</span><span class="pattern-problems"><a href="https://leetcode.com/problems/valid-parentheses/" target="_blank" rel="noopener">#20</a></span> | <span class="pattern-link" data-algo="Monotonic Stack">Monotonic Stack</span><span class="pattern-problems"><a href="https://leetcode.com/problems/next-greater-element-i/" target="_blank" rel="noopener">#496</a> <a href="https://leetcode.com/problems/daily-temperatures/" target="_blank" rel="noopener">#739</a></span> |  |  |  |
| **DFS** | Exploring every path | <span class="pattern-link" data-algo="Tree DFS">Trees</span><span class="pattern-problems"><a href="https://leetcode.com/problems/maximum-depth-of-binary-tree/" target="_blank" rel="noopener">#104</a> <a href="https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/" target="_blank" rel="noopener">#236</a></span> | <span class="pattern-link" data-algo="Grid DFS">Grids</span><span class="pattern-problems"><a href="https://leetcode.com/problems/flood-fill/" target="_blank" rel="noopener">#733</a> <a href="https://leetcode.com/problems/number-of-islands/" target="_blank" rel="noopener">#200</a></span> | <span class="pattern-link" data-algo="Backtracking">Backtracking</span><span class="pattern-problems"><a href="https://leetcode.com/problems/subsets/" target="_blank" rel="noopener">#78</a></span> |  |  |
| **BFS** | Shortest paths, level by level | <span class="pattern-link" data-algo="BFS Traversal">Traversal</span><span class="pattern-problems"><a href="https://leetcode.com/problems/average-of-levels-in-binary-tree/" target="_blank" rel="noopener">#637</a> <a href="https://leetcode.com/problems/binary-tree-level-order-traversal/" target="_blank" rel="noopener">#102</a></span> |  |  |  |  |
| **Heap** | Fast access to the smallest or largest | <span class="pattern-link" data-algo="Top K">Top K</span><span class="pattern-problems"><a href="https://leetcode.com/problems/kth-largest-element-in-a-stream/" target="_blank" rel="noopener">#703</a> <a href="https://leetcode.com/problems/kth-largest-element-in-an-array/" target="_blank" rel="noopener">#215</a></span> |  |  |  |  |
| **DP** | Reusing answers to subproblems | <span class="pattern-link" data-algo="1D DP">1D DP</span><span class="pattern-problems"><a href="https://leetcode.com/problems/climbing-stairs/" target="_blank" rel="noopener">#70</a> <a href="https://leetcode.com/problems/house-robber/" target="_blank" rel="noopener">#198</a></span> | <span class="pattern-link" data-algo="2D DP">2D DP</span><span class="pattern-problems"><a href="https://leetcode.com/problems/unique-paths/" target="_blank" rel="noopener">#62</a></span> |  |  |  |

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

#### DFS · Maximum Depth of Binary Tree

- **Data:** Tree
- **Limits:** Large · Linear
- **Brute force:** Each item
- **Plan:** <span class="pattern-link" data-algo="DFS">DFS</span> › <span class="pattern-link" data-algo="Tree DFS">Trees</span> → 1 + max(depth(left), depth(right)) · O(n)

#### DFS · Lowest Common Ancestor of a Binary Tree

- **Data:** Tree
- **Limits:** Large · Linear
- **Brute force:** Each item
- **Plan:** <span class="pattern-link" data-algo="DFS">DFS</span> › <span class="pattern-link" data-algo="Tree DFS">Trees</span> → return the node where p and q are found on different sides · O(n)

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

#### DFS · Subsets

- **Data:** Array / string
- **Limits:** Small · Linear
- **Brute force:** Subsets
- **Plan:** <span class="pattern-link" data-algo="DFS">DFS</span> › <span class="pattern-link" data-algo="Backtracking">Backtracking</span> → take it, recurse, undo, skip it · O(2ⁿ)

#### BFS · Average of Levels in Binary Tree

- **Data:** Tree
- **Limits:** Large · Linear
- **Brute force:** Every route
- **Plan:** <span class="pattern-link" data-algo="BFS">BFS</span> › <span class="pattern-link" data-algo="BFS Traversal">Traversal</span> → queue, average each level · O(n)

#### BFS · Binary Tree Level Order Traversal

- **Data:** Tree
- **Limits:** Large · Linear
- **Brute force:** Every route
- **Plan:** <span class="pattern-link" data-algo="BFS">BFS</span> › <span class="pattern-link" data-algo="BFS Traversal">Traversal</span> → queue, process one level at a time · O(n)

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

#### DP · Unique Paths

- **Data:** Graph
- **Limits:** Medium · Linear
- **Brute force:** Ways / best
- **Plan:** <span class="pattern-link" data-algo="DP">DP</span> › <span class="pattern-link" data-algo="2D DP">2D DP</span> → paths(r, c) = paths from above + from the left · O(m·n)


## Step 1: Time Constraints {.hidden}

### Small n ($\le 20$)

- Brute force approaches are viable
- Backtracking and recursion
- Exponential time complexity ($2^n$, $n!$) is acceptable
- Try all possible combinations/permutations

### Medium n ($10^3$ to $10^6$) {.row-span-2}

- ❌ No brute force solutions
- Linear time $O(n)$ or $O(n \log n)$ solutions
- Greedy algorithms
- Two pointers technique
- Heap-based solutions
- Dynamic programming

### Large n ($\ge 10^7$)

- ❌ No linear time solutions
- $O(\log n)$ solutions only
- Binary Search
- Mathematical formulas
- $O(1)$ constant time approaches

## Space Constraints {.hidden}

### O(1) Constant Space / In-Place {.row-span-2}

- "in-place"
- "constant space"
- "without extra space"
- "modify"
- "O(1) space"

### O(N) Linear Space / New Structure

- "new array"
- "return a new"
- "clone"
- "deep copy"

## Step 2: Analyze Input Format {.hidden}

### Tree / Binary Tree / BST {.row-span-2}

- **DFS:** all paths, recursive exploration, preorder/inorder/postorder
- **BFS:** level-by-level, shortest path in unweighted tree
- **Consider:** tree properties, parent-child relationships

### Graph (nodes + edges) {.row-span-2}

- **BFS:** shortest path
- **DFS:** connected components
- **Union Find:** "connected components" or "number of groups"
- **Topological Sort:** dependencies / ordering

### 2D Grid / Matrix

- **DFS/BFS:** "islands" problems
- **Union Find:** connected regions
- **DP:** path finding/optimization
- **Consider:** 4-directional or 8-directional movement

### Sorted Array

- Two pointers technique
- Binary search
- Greedy approach

### String

- **Two Pointers:** palindromes
- **Sliding Window:** substrings
- **Trie:** word dictionary problems
- **Stack:** parentheses/brackets

### Linked List

- Two pointers (fast/slow)
- Dummy node techniques
- Cycle detection

## Analyze Output Format {.hidden}

### List of Lists

*(combinations, subsets, paths)*
- **Backtracking** is almost always the answer
- Generate all possibilities
- Use recursion with choice/no-choice pattern

### Single Number

*(max/min profit, cost, ways, jumps)*
- **Dynamic Programming** for optimization
- **Greedy** for local optimal choices
- **Math** approach for counting

### Modified Array/String

*(in-place operations)*
- **Two Pointers** for in-place modifications (e.g., overwriting duplicates)

### Ordered List

*(sorted sequence, valid task order)*
- Sorting with custom comparators
- **Topological Sort** for dependencies
- **Heap** for maintaining order

## Step 3: Keyword Pattern Recognition {.hidden}

### Hash Map

- **"anagram"**
- **"encode a list of strings"**
- **"except nums[i]"**
- **"board is valid"**
- **"majority element"**
- **"getrandom"**
- **"palindrome that can be built"**
- "majority"
- **"pair of indices"**
- **"indices i and j"**
- **"contains duplicate"**
- **"longest consecutive"**
- **"least recently used"**
- "appears at least twice"
- "every element is distinct"
- "add up to target"
- "indices of the two numbers"
- "subarrays whose sum"
- "sum equals"
- **"frequency"**
- "isomorphic"
- "non-repeating"
- "intersection"
- "number of times"
- "unique character"
- **"bijection"**
- **"distinct indices"**
- "letters from"

### Two Pointers

- **"palindrome"**
- **"into a single array"**
- **"remove duplicates"**
- **"most water"**
- **"triplets"**
- **"trap"**
- **"palindromic"**
- "quadruplets"
- "three integers"
- **"already sorted"**
- "relative order"
- "in-place"
- "squares"
- "reverse"
- **"longest substring"**
- **"abs(i - j) <= k"**
- **"anagrams in"**
- **"shortest substring"**
- **"minimum window"**
- **"contiguous subarray"**
- **"contains a permutation"**
- "consecutive 1"
- "at most k"
- "window"
- "subarray"
- **"size k"**
- **"length k"**
- "substring"
- **"linked list"**
- **"only one repeated number"**
- **"listnode"**
- "linked-list"
- "head of"
- "next pointer"
- "cycle"

### Binary Search

- **"o(log"**
- **"timestamp"**
- **"log n"**
- **"minimize the number of calls"**
- "guess"
- **"rotated"**
- **"first and last position"**
- **"starting and ending position"**
- **"eating speed"**
- **"minimize the maximum"**
- "least weight capacity"
- "within h hours"
- "sorted"

### Stack

- **"parentheses"**
- **"car fleet"**
- **"calculator"**
- "catch up"
- "valid expression"
- **"next greater"**
- **"reverse polish notation"**
- **"warmer temperature"**
- **"histogram"**
- "brackets"
- "monotonic"
- "stack"
- **"span"**
- "previous greater"
- "next smaller"
- "directory"
- "collision"

### DFS

- **"binary tree"**
- **"binary search tree"**
- "bst"
- "subtree"
- "lowest common ancestor"
- "leaf"
- "inorder"
- "preorder"
- **"all possible"**
- **"all the possible"**
- **"generate all"**
- **"power set"**
- **"unique combinations"**
- **"exists in the grid"**
- **"well-formed"**
- "permutation"
- "combination"
- "subset"
- **"n-queens"**
- **"distinct solutions"**
- "return all"
- **"sudoku"**
- **"itinerary"**
- **"equations"**
- **"belong to the same person"**
- **"island"**
- **"flood fill"**
- **"4-directionally"**
- **"province"**
- "connected components"
- "directed edges"
- "neighbors"
- "edges"
- "connected"
- **"connecting adjacent"**
- "region"

### BFS

- "level order"
- **"level by level"**
- **"rotting"**
- **"minimum number of minutes"**
- **"minimum number of steps"**
- **"graph"**
- **"alien"**
- **"order of the letters"**
- **"snake"**
- **"ladder"**
- **"mutation"**
- "tickets"
- **"prerequisite"**
- "transformation sequence"
- "nearest"
- **"shortest path"**

- **"swim"**
- "network"
- **"cheapest"**
- "cities"
- **"weighted"**
- **"minimum effort"**
### Heap

- **"kth largest"**
- **"capital"**
- **"k pairs"**
- **"based on the frequency"**
- **"kth smallest"**
- **"k closest"**
- **"top k"**
- **"k most frequent"**
- **"data stream"**
- **"merge k sorted"**
- **"k linked-list"**
- **"heaviest"**
- **"cpu"**
- "priority queue"
- "median"
- "rearrange"
- "most recent"

### DP

- **"distinct ways"**
- **"number of different expressions"**
- **"increasing path"**
- **"burst"**
- **"maximum possible sum"**
- **"transaction"**
- **"largest square"**
- **"number of ways"**
- **"fewest"**
- **"make up that amount"**
- **"subsequence"**
- **"largest sum"**
- **"unique paths"**
- **"segmented"**
- **"partition"**
- **"robber"**
- **"reach the last index"**
- **"regular expression"**
- "maximum amount"
- "stock"
- **"staircase"**
- **"largest product"**
- "minimum number of operations"
- **"top-left"**
- **"top left"**
- **"number of possible"**
- **"interleaving"**
