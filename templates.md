## Hash Map

**Best for:** Fast lookup and counting.

**Note:** A `set` is just a `dict` that only stores keys (no values).

```python
hashmap = {}

hashmap[key] = value                    # insert/update
hashmap[key]                            # lookup
hashmap.get(key, default)               # safe lookup
key in hashmap                          # contains
hashmap.pop(key)                        # remove

for key, value in hashmap.items():      # iterate
    pass
```

```python
hashset = set()

hashset.add(value)                      # insert
value in hashset                        # contains
hashset.remove(value)                   # remove
hashset.discard(value)                  # safe remove

for value in hashset:                   # iterate
    pass
```

## Seen

**Best for:** Detecting duplicates or already-visited values.

**Time:** $O(n)$ · **Space:** $O(n)$

**Look for:** "duplicate", "appears at least twice", "distinct", "contains duplicate", "consecutive", "exists", "unsorted"

```python
seen = set()

for x in arr:
    if x in seen:
        ...                             # x appeared before
    seen.add(x)
```

## Frequency

**Best for:** Counting how many of each item, or grouping items that share a key.

**Time:** $O(n)$ · **Space:** $O(k)$ (k = distinct values)

**Look for:** "anagram", "frequency", "most frequent", "group", "non-repeating", "count", "letters", "used once", "characters"

```python
count = {}                              # key -> count

for x in arr:
    count[x] = count.get(x, 0) + 1
```

```python
groups = {}                             # key -> items

for x in arr:
    key = ...                           # what the items share
    if key not in groups:
        groups[key] = []
    groups[key].append(x)
```

## Complement

**Best for:** Finding a pair, or a subarray, that adds up to a target.

**Time:** $O(n)$ · **Space:** $O(n)$

**Look for:** "pair of indices", "indices i and j", "indices of the two numbers", "sum equals", "equals k"

```python
seen = {}                               # key -> index or count

for x in arr:
    key = ...
    complement = target - key
    if complement in seen:
        ...                             # complement found
    seen[key] = ...
```

## Two Pointers

**Best for:** Scanning in a single pass.

**Idea:** two indices replace a nested loop: $O(n)$ instead of $O(n^2)$.

## Opposite Ends

**Best for:** Palindromes and pair sums in sorted arrays.

**Time:** $O(n)$ · **Space:** $O(1)$

**Look for:** "palindrome", "sorted", "most water", "container", "triplets", "pair", "already sorted", "trap", "reverses", "closest", "quadruplets", "target"

```python
left, right = 0, len(arr) - 1

while left < right:
    ...                                 # use arr[left] and arr[right]
    if ...:
        left += 1
    else:
        right -= 1
```

**3Sum:** sort, fix one number, then run this on the rest.

## Same Direction

**Best for:** In-place array edits like removing duplicates or moving zeroes.

**Time:** $O(n)$ · **Space:** $O(1)$

**Look for:** "in-place", "remove duplicates", "relative order", "move all", "remove all occurrences"

```python
slow = 0

for fast in range(len(arr)):
    if ...:                             # keep arr[fast]
        arr[slow], arr[fast] = arr[fast], arr[slow]
        slow += 1

return slow
```

## Sliding Window

**Best for:** Longest, shortest or fixed-size contiguous subarrays and substrings.

**Time:** $O(n)$ · **Space:** $O(k)$ (k = items in the window)

**Look for:** "longest substring", "longest", "shortest", "minimal length", "at most k", "without repeating", "length k", "size k", "equal to k", "permutation", "window of size"

```python
left = 0

for right in range(len(arr)):
    ...                                 # add arr[right]
    while ...:                          # window breaks the rule
        ...                             # remove arr[left]
        left += 1
    ...                                 # window is arr[left:right + 1]
```

## Linked List Reversal

**Best for:** Reversing a linked list in place.

**Time:** $O(n)$ · **Space:** $O(1)$

**Look for:** "reverse", "reversed", "linked list"

```python
prev, curr = None, head

while curr:
    nxt = curr.next
    curr.next = prev
    prev = curr
    curr = nxt

return prev
```

## Fast & Slow Pointers

**Best for:** Finding a cycle or the middle of a linked list.

**Time:** $O(n)$ · **Space:** $O(1)$

**Look for:** "cycle", "middle", "from the end", "nth node", "palindrome", "reorder", "linked list"

```python
slow = fast = head

while fast and fast.next:
    slow = slow.next
    fast = fast.next.next
    if slow is fast:
        return True

# no cycle: slow is now at the middle
```

## Binary Search

**Best for:** Fast search in sorted data.

```python
left, right = 0, len(arr) - 1

while left <= right:
    mid = (left + right) // 2

    if ...:                             # answer is right of mid
        left = mid + 1
    else:
        right = mid - 1
```

## Classic Binary Search

**Best for:** Finding a target in a sorted (or rotated) array.

**Time:** $O(\log n)$ · **Space:** $O(1)$

**Look for:** "target", "search", "first and last position", "starting and ending position", "insert position", "guess", "pick", "rotated", "pivot", "rotated sorted"

```python
left, right = 0, len(arr) - 1

while left <= right:
    mid = (left + right) // 2
    if arr[mid] == target:
        return mid
    elif arr[mid] < target:
        left = mid + 1
    else:
        right = mid - 1

return -1
```

**Rotated array:** one half around `mid` is always sorted. If the target lies inside that half, search it; otherwise search the other half.

## Binary Search on Answer

**Best for:** "Smallest/largest value that works" when a guess can be checked quickly.

**Time:** $O(n \log R)$ · **Space:** $O(1)$ (R = range of answers, each check is O(n))

**Look for:** "minimum integer", "speed", "capacity", "within h hours", "minimize the maximum", "least weight capacity"

```python
left, right = ..., ...                  # range of possible answers

while left < right:
    mid = (left + right) // 2
    if ...:                             # mid works
        right = mid
    else:
        left = mid + 1

return left
```

## Stack

**Best for:** Last-in, first-out processing.

```python
stack = []

stack.append(x)                         # push
stack.pop()                             # pop
stack[-1]                               # peek
not stack                               # is empty
```

## Matching Brackets

**Best for:** Valid parentheses or any open/close pairing.

**Time:** $O(n)$ · **Space:** $O(n)$

**Look for:** "parentheses", "brackets", "well-formed", "expression", "evaluate", "calculator", "reverse polish notation"

```python
pairs = {')': '(', ']': '[', '}': '{'}
stack = []

for ch in s:
    if ch in pairs:
        if not stack or stack.pop() != pairs[ch]:
            return False
    else:
        stack.append(ch)

return not stack
```

## Monotonic Stack

**Best for:** Next greater/smaller element, or "how many days until warmer".

**Time:** $O(n)$ · **Space:** $O(n)$ (each index is pushed and popped once)

**Look for:** "next greater", "next smaller", "previous greater", "warmer", "span", "histogram"

```python
stack = []                              # indices, values decreasing

for i, x in enumerate(arr):
    while stack and arr[stack[-1]] < x:
        j = stack.pop()
        ...                             # x is the next greater for arr[j]
    stack.append(i)
```

## DFS :: Depth-First Search

**Best for:** Exploring every path.

```python
visited = set()

def dfs(node):
    if ...:                             # empty, out of bounds or visited
        return
    visited.add(node)
    for nxt in ...:                     # children or neighbours
        dfs(nxt)
```

**Note:** Trees, grids and backtracking all use this same recursion.

## Tree DFS :: Tree Depth-First Search

**Best for:** Depth, paths, or comparing and modifying trees.

**Time:** $O(n)$ · **Space:** $O(h)$ (h = tree height)

**Look for:** "depth", "invert", "same", "identical", "path", "diameter", "balanced", "subtree", "binary search tree", "bst", "kth smallest", "valid bst"

```python
def dfs(node):
    if not node:
        return ...                      # empty tree

    left = dfs(node.left)
    right = dfs(node.right)

    return ...                          # combine node, left, right
```

**Visit order:** where you use the node decides the order:

```python
def dfs(node):
    if not node:
        return
    print(node.val)                     # node first (pre-order)
    dfs(node.left)
    print(node.val)                     # left, node, right (in-order)
    dfs(node.right)
    print(node.val)                     # children first (post-order)
```

## Grid DFS :: Grid Depth-First Search

**Best for:** Islands, regions and flood fill on a grid.

**Time:** $O(m \cdot n)$ · **Space:** $O(m \cdot n)$

**Look for:** "island", "grid", "flood fill", "4-directionally", "region", "connected components", "province", "neighbors"

```python
def dfs(r, c):
    if not (0 <= r < rows and 0 <= c < cols) or (r, c) in visited:
        return
    if ...:                             # not part of the region
        return
    visited.add((r, c))
    for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
        dfs(r + dr, c + dc)
```

**Count islands:** call `dfs` from every unvisited land cell, and count the calls.

## Backtracking

**Best for:** Generating every subset, permutation or combination.

**Time:** $O(n \cdot 2^n)$ · **Space:** $O(n)$ (recursion depth)

**Look for:** "subset", "power set", "permutation", "all possible orderings", "combination", "sum to target", "k numbers", "chosen"

```python
res = []

def backtrack(start, path):
    res.append(path[:])                 # every path is a subset
    for i in range(start, len(nums)):
        path.append(nums[i])
        backtrack(i + 1, path)
        path.pop()

backtrack(0, [])
```

## BFS :: Breadth-First Search

**Best for:** Shortest paths, level by level.

```python
queue = deque([start])                  # from collections import deque

queue.append(x)
queue.popleft()
```

## BFS Traversal :: Breadth-First Traversal

**Best for:** Level-order traversal, or the fewest steps in a grid or graph.

**Time:** $O(V + E)$ · **Space:** $O(V)$ (tree: O(w), w = widest level)

**Look for:** "level order", "level by level", "level", "right side", "top to bottom", "shortest path", "fewest", "minimum number of steps", "nearest", "rotting", "clear path", "transformation sequence", "path exists"

```python
queue = deque([start])
visited = {start}

while queue:
    for _ in range(len(queue)):         # one level
        node = queue.popleft()
        ...                             # process node
        for nei in ...:                 # children or neighbours
            if nei not in visited:
                visited.add(nei)
                queue.append(nei)
```

## Heap

**Best for:** Fast access to the smallest or largest.

```python
heap = []

heapq.heappush(heap, x)                 # add, O(log n)
heapq.heappop(heap)                     # remove the smallest, O(log n)
heap[0]                                 # peek the smallest
```

**Note:** Python only has a min-heap. Push `-x` to get a max-heap.

## Top K

**Best for:** The k largest, smallest, closest or most frequent items.

**Time:** $O(n \log k)$ · **Space:** $O(k)$

**Look for:** "kth largest", "k closest", "top k", "k most frequent", "kth smallest", "k largest", "median", "middle value", "merge k", "k sorted", "k linked-list", "k linked list", "most recent", "news feed", "feed"

```python
heap = []                               # the k largest so far

for x in arr:
    heapq.heappush(heap, x)
    if len(heap) > k:
        heapq.heappop(heap)
```

**Tip:** `heap[0]` is the kth largest. For the k smallest, push `-x`.

## DP :: Dynamic Programming

**Best for:** Reusing answers to subproblems.

```python
memo = {}                               # top-down: recursion + memo

def dp(i):
    if ...:                             # base case
        return ...
    if i in memo:
        return memo[i]
    memo[i] = ...                       # from smaller dp(...) calls
    return memo[i]
```

**Bottom-up:** fill a `dp` array from the base case up (see 1D DP).

## 1D DP :: 1D Dynamic Programming

**Best for:** The answer at step i depends on the previous one or two answers.

**Time:** $O(n)$ · **Space:** $O(n)$ (O(1) keeping only the last two values)

**Look for:** "climb", "staircase", "rob", "houses", "largest sum", "maximum subarray", "decode", "steps", "segmented", "dictionary", "increasing subsequence", "longest increasing", "subsequence", "coins", "amount", "make up", "partition", "subset sum", "target sum"

```python
dp = [0] * (n + 1)                      # dp[i] = answer for the first i items
dp[0], dp[1] = ..., ...                 # base cases

for i in range(2, n + 1):
    dp[i] = ...                         # from dp[i - 1] and dp[i - 2]

return dp[n]
```

## 2D DP :: 2D Dynamic Programming

**Best for:** A grid or two strings, where `dp[i][j]` depends on its neighbours.

**Time:** $O(m \cdot n)$ · **Space:** $O(m \cdot n)$ (O(n) keeping only the previous row)

**Look for:** "common subsequence", "edit distance", "operations", "grid", "unique paths", "word1"

```python
m, n = len(a), len(b)
dp = [[0] * (n + 1) for _ in range(m + 1)]  # dp[i][j] = answer for a[:i], b[:j]

for i in range(1, m + 1):
    for j in range(1, n + 1):
        dp[i][j] = ...                  # from dp[i-1][j], dp[i][j-1], dp[i-1][j-1]

return dp[m][n]
```

**Unique Paths:** `dp[r][c] = dp[r - 1][c] + dp[r][c - 1]`.

## Structure Traversal (See Step 2)

**Best for:** No known pattern matched: a plain pass over the input is often enough.

```python
for x in arr:
    ...                                 # process x

curr = head
while curr:
    ...                                 # process curr.val
    curr = curr.next
```

## Ad-Hoc / Brute Force

**Best for:** Small inputs ($n \le 100$) with no clear pattern: try every option.

```python
for i in range(n):
    for j in range(i + 1, n):
        ...                             # check arr[i] and arr[j]
```
