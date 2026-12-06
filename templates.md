## Linked Lists

Efficient insertion and deletion in sequential data.

**Best for:** Node traversal, cycles, reversal.

```python
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next
```

```python
dummy = ListNode(next=head)             # use dummy if head might change
curr = dummy

while curr.next:                        # traverse
    curr = curr.next

node.next = node.next.next              # delete the node after node
new.next = node.next                    # insert new after node
node.next = new
```

## Linked List Reversal

**Best for:** Reversing a linked list (or part of it) in place.

**Time:** $O(n)$ · **Space:** $O(1)$

**Look for:** "reverse", "reversed"

```python
prev, curr = None, head

while curr:
    nxt = curr.next
    curr.next = prev                    # flip pointer
    prev = curr
    curr = nxt

return prev                             # new head
```

## Merge Sorted Lists

**Best for:** Merging two sorted linked lists into one.

**Time:** $O(n + m)$ · **Space:** $O(1)$

**Look for:** "merge", "sorted linked list", "splicing"

```python
dummy = tail = ListNode()

while l1 and l2:
    if l1.val <= l2.val:
        tail.next = l1
        l1 = l1.next
    else:
        tail.next = l2
        l2 = l2.next
    tail = tail.next

tail.next = l1 or l2                    # attach the leftovers
return dummy.next
```

## Fast & Slow Pointers

**Best for:** Detecting cycles, finding the middle, or the nth node from the end.

**Time:** $O(n)$ · **Space:** $O(1)$

**Look for:** "cycle", "middle", "from the end", "nth node", "palindrome", "reorder"

```python
slow = fast = head

while fast and fast.next:
    slow = slow.next                    # 1 step
    fast = fast.next.next               # 2 steps
    if slow is fast:
        return True                     # cycle found

# no cycle: slow is now at the middle
```

**Nth from end:** move `fast` n steps ahead first, then move both 1 step at a time.

## Two Pointers

**Best for:** Sorted arrays, palindromes, pair sums.

**Idea:** Two indices move through the data, so one pass replaces a nested loop ($O(N)$ instead of $O(N^2)$).

```python
left, right = 0, len(arr) - 1

while left < right:
    # use arr[left] and arr[right]
    # then move left forward, right backward, or both
```

**Note:** The pointers can also start together and move in the same direction.

## Opposite Ends

**Best for:** Pair sums in sorted arrays, palindromes, 3Sum (fix one number, two-pointer the rest).

**Time:** $O(n)$ · **Space:** $O(1)$ (3Sum: O(n^2) after sorting)

**Look for:** "palindrome", "sorted", "most water", "container", "triplets", "pair", "already sorted", "trap", "reverses", "closest", "quadruplets", "target"

```python
left, right = 0, len(arr) - 1

while left < right:
    total = arr[left] + arr[right]
    if total == target:
        return [left, right]
    elif total < target:
        left += 1                       # need a bigger sum
    else:
        right -= 1                      # need a smaller sum
```

## Same Direction

**Best for:** In-place array edits like removing duplicates or moving zeroes.

**Time:** $O(n)$ · **Space:** $O(1)$

**Look for:** "in-place", "remove duplicates", "relative order", "move all", "remove all occurrences"

```python
slow = 0                                # next position for a kept element

for fast in range(len(arr)):            # fast reads every element
    if keep(arr[fast]):
        arr[slow], arr[fast] = arr[fast], arr[slow]   # swap keeps all values (Move Zeroes)
        slow += 1

return slow                             # length of the kept part
```

## Sliding Window

**Best for:** Contiguous subarray/substring problems.

**Idea:** Keep a window `[left, right]` over the data. Grow it from the right, and shrink it from the left when it breaks a rule.

```python
left = 0

for right in range(len(arr)):
    # add arr[right] to the window

    # if needed, remove arr[left] and move left forward

    # window is arr[left:right + 1], size = right - left + 1
```

## Variable Window

**Best for:** Longest/shortest subarray or substring that satisfies a condition.

**Time:** $O(n)$ · **Space:** $O(k)$ (k = items in the window)

**Look for:** "longest substring", "longest", "shortest", "minimal length", "at most k", "without repeating"

```python
left = 0
window = {}
best = 0

for right in range(len(arr)):
    # add arr[right] to the window

    while invalid(window):
        # remove arr[left] from the window
        left += 1

    best = max(best, right - left + 1)
```

## Fixed Window

**Best for:** Subarrays or substrings of exactly size k.

**Time:** $O(n)$ · **Space:** $O(1)$ (O(k) with a count dict)

**Look for:** "length k", "size k", "equal to k", "permutation", "window of size"

```python
window = sum(arr[:k])                   # or a count dict for strings
best = window

for right in range(k, len(arr)):
    window += arr[right] - arr[right - k]   # add newest, drop oldest
    best = max(best, window)
```

## HashMap & HashSet

**Best for:** Fast lookup and membership checks.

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

## Binary Search

**Best for:** Sorted data, finding a target/boundary.

```python
left, right = 0, len(arr) - 1

while left <= right:
    mid = (left + right) // 2

    if go_right(mid):
        left = mid + 1                  # search the right half
    else:
        right = mid - 1                 # search the left half
```

**Which loop?**
- `while left <= right` with `mid ± 1`: looking for an exact match.
- `while left < right` with `right = mid`: narrowing down to a boundary (the first value that works).

## Classic Binary Search

**Best for:** Finding a target, or its first/last position, in a sorted array.

**Time:** $O(\log n)$ · **Space:** $O(1)$

**Look for:** "target", "search", "first and last position", "starting and ending position", "insert position", "guess", "pick"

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

**First/last position:** on a match, save `mid` and keep searching left (or right).

## Rotated Sorted Array

**Best for:** Searching a sorted array that was rotated at an unknown pivot.

**Time:** $O(\log n)$ · **Space:** $O(1)$

**Look for:** "rotated", "pivot", "rotated sorted"

```python
left, right = 0, len(nums) - 1

while left <= right:
    mid = (left + right) // 2
    if nums[mid] == target:
        return mid

    if nums[left] <= nums[mid]:         # left half is sorted
        if nums[left] <= target < nums[mid]:
            right = mid - 1
        else:
            left = mid + 1
    else:                               # right half is sorted
        if nums[mid] < target <= nums[right]:
            left = mid + 1
        else:
            right = mid - 1

return -1
```

## Binary Search on Answer

**Best for:** "Smallest/largest value that works" when a guess can be checked quickly.

**Time:** $O(n \log R)$ · **Space:** $O(1)$ (R = range of answers, each check is O(n))

**Look for:** "minimum integer", "speed", "capacity", "within h hours", "minimize the maximum", "least weight capacity"

```python
left, right = LOW, HIGH                 # range of possible answers

while left < right:
    mid = (left + right) // 2
    if feasible(mid):
        right = mid                     # works, try smaller
    else:
        left = mid + 1                  # fails, go bigger

return left                             # smallest value that works
```

## Dynamic Programming

**Best for:** Optimization, counting ways, overlapping subproblems.

```python
# Top-down: Recursion + Memoization
memo = {}

def dp(i):
    if BASE_CASE:
        return VALUE

    if i in memo:
        return memo[i]

    left = dp(i - 1)
    right = dp(i - 2)
    memo[i] = RESULT
    return memo[i]
```

```python
# Bottom-up: Iterative DP
def dp(n):
    arr = [0] * (n + 1)
    arr[0] = VALUE
    arr[1] = VALUE

    for i in range(2, n + 1):
        arr[i] = RESULT

    return arr[n]
```

## 1D DP

**Best for:** The answer at step i depends on the previous one or two answers.

**Time:** $O(n)$ · **Space:** $O(n)$ (O(1) keeping only the last two values)

**Look for:** "climb", "staircase", "rob", "houses", "largest sum", "maximum subarray", "decode", "steps", "segmented", "dictionary"

```python
dp = [0] * (n + 1)                      # dp[i] = answer for the first i items
dp[1] = nums[0]

for i in range(2, n + 1):
    dp[i] = max(dp[i - 1], dp[i - 2] + nums[i - 1])   # skip or take (House Robber)

return dp[n]
```

**Kadane's (max subarray sum, #53):** `curr = max(num, curr + num)`, then `best = max(best, curr)`.

## Knapsack

**Best for:** Picking items (coins, weights) to reach a target amount.

**Time:** $O(n \cdot amount)$ · **Space:** $O(amount)$

**Look for:** "coins", "amount", "make up", "partition", "subset sum", "target sum"

```python
dp = [float('inf')] * (amount + 1)      # dp[a] = fewest coins to make a
dp[0] = 0

for a in range(1, amount + 1):
    for coin in coins:
        if coin <= a:
            dp[a] = min(dp[a], dp[a - coin] + 1)

return dp[amount] if dp[amount] != float('inf') else -1
```

## Longest Increasing Subsequence

**Best for:** Longest subsequence that follows an order.

**Time:** $O(n^2)$ · **Space:** $O(n)$ (O(n \log n) with binary search)

**Look for:** "increasing subsequence", "longest increasing", "subsequence"

```python
dp = [1] * len(nums)                    # dp[i] = LIS ending at i

for i in range(len(nums)):
    for j in range(i):
        if nums[j] < nums[i]:
            dp[i] = max(dp[i], dp[j] + 1)

return max(dp)
```

## 2D DP

**Best for:** Two strings or a grid, where `dp[i][j]` depends on its neighbors (LCS, Edit Distance, Unique Paths).

**Time:** $O(m \cdot n)$ · **Space:** $O(m \cdot n)$ (O(n) keeping only the previous row)

**Look for:** "common subsequence", "edit distance", "operations", "grid", "unique paths", "word1"

```python
m, n = len(a), len(b)
dp = [[0] * (n + 1) for _ in range(m + 1)]  # dp[i][j] = answer for a[:i], b[:j]

for i in range(1, m + 1):
    for j in range(1, n + 1):
        if a[i - 1] == b[j - 1]:
            dp[i][j] = dp[i - 1][j - 1] + 1                 # characters match (LCS)
        else:
            dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])      # skip one character

return dp[m][n]
```

**Edit Distance:** on a mismatch use `1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])`.

## Trees

**Best for:** Parent–child (hierarchical) data.

```python
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right
```

## Tree DFS

**Best for:** Depth, paths, or comparing and modifying trees.

**Time:** $O(n)$ · **Space:** $O(h)$ (h = tree height)

**Look for:** "depth", "invert", "same", "identical", "path", "diameter", "balanced", "subtree"

```python
def dfs(node):
    if not node:
        return ...                      # empty tree

    left = dfs(node.left)
    right = dfs(node.right)

    return ...                          # combine node, left, right
```

**Tip:** where you use the node decides the visit order:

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

## Tree BFS

**Best for:** Level-order traversal or anything "per level".

**Time:** $O(n)$ · **Space:** $O(w)$ (w = widest level)

**Look for:** "level order", "level by level", "level", "right side", "top to bottom"

```python
if not root:
    return []

queue = deque([root])
levels = []

while queue:
    level = []
    for _ in range(len(queue)):         # process one level
        node = queue.popleft()
        level.append(node.val)
        if node.left:
            queue.append(node.left)
        if node.right:
            queue.append(node.right)
    levels.append(level)
```

## Binary Search Tree

**Best for:** Using the left < node < right ordering.

**Time:** $O(n)$ · **Space:** $O(h)$ (search/insert: O(h))

**Look for:** "binary search tree", "bst", "kth smallest", "valid bst"

```python
def valid(node, low, high):
    if not node:
        return True
    if not (low < node.val < high):
        return False
    return valid(node.left, low, node.val) and valid(node.right, node.val, high)

valid(root, float('-inf'), float('inf'))
```

**Tip:** an in-order traversal of a BST visits values in sorted order.

## Backtracking

**Best for:** Generating all combinations, permutations, or subsets.

```python
def backtrack(path, choices):
    if is_solution(path):
        results.append(path[:])  # Save a copy
        return

    for choice in choices:
        path.append(choice)            # 1. Choose
        backtrack(path, next_choices)  # 2. Explore
        path.pop()                     # 3. Un-choose (backtrack)
```

## Subsets

**Best for:** Generating every subset (power set).

**Time:** $O(n \cdot 2^n)$ · **Space:** $O(n)$ (recursion depth)

**Look for:** "subset", "power set"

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

## Permutations

**Best for:** Generating every ordering of the items.

**Time:** $O(n \cdot n!)$ · **Space:** $O(n)$ (recursion depth)

**Look for:** "permutation", "all possible orderings"

```python
res = []

def backtrack(path, used):
    if len(path) == len(nums):
        res.append(path[:])
        return
    for i in range(len(nums)):
        if used[i]:
            continue
        used[i] = True
        path.append(nums[i])
        backtrack(path, used)
        path.pop()
        used[i] = False

backtrack([], [False] * len(nums))
```

## Combinations

**Best for:** Choosing k items, or items that add up to a target.

**Time:** $O(2^n)$ · **Space:** $O(n)$ (exponential; prune early)

**Look for:** "combination", "sum to target", "k numbers", "chosen"

```python
res = []

def backtrack(start, path, remaining):
    if remaining == 0:
        res.append(path[:])
        return
    for i in range(start, len(nums)):
        if nums[i] > remaining:
            continue
        path.append(nums[i])
        backtrack(i, path, remaining - nums[i])   # i: reuse allowed, i + 1: no reuse
        path.pop()

backtrack(0, [], target)
```

## Graphs

**Best for:** Connected components, islands, shortest paths, topological order.

```python
graph = defaultdict(list)               # adjacency list

for a, b in edges:
    graph[a].append(b)
    graph[b].append(a)                  # skip for directed graphs
```

```python
# DFS
visited = set()

def dfs(node):
    visited.add(node)
    for nei in graph[node]:
        if nei not in visited:
            dfs(nei)
```

```python
# BFS (shortest path in an unweighted graph)
queue = deque([start])
visited = {start}

while queue:
    node = queue.popleft()
    for nei in graph[node]:
        if nei not in visited:
            visited.add(nei)
            queue.append(nei)
```

## Graph DFS / BFS

**Best for:** Islands, connected components, flood fill, or cloning a graph.

**Time:** $O(m \cdot n)$ · **Space:** $O(m \cdot n)$ (adjacency list: O(V + E))

**Look for:** "island", "grid", "flood fill", "clone", "4-directionally", "neighbors", "region", "rotting"

```python
def dfs(r, c):
    if r < 0 or c < 0 or r >= rows or c >= cols:
        return
    if (r, c) in visited or grid[r][c] == "0":
        return
    visited.add((r, c))
    for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
        dfs(r + dr, c + dc)

for r in range(rows):
    for c in range(cols):
        if grid[r][c] == "1" and (r, c) not in visited:
            dfs(r, c)
            count += 1                  # found a new island
```

## Topological Sort

**Best for:** Ordering tasks with prerequisites, or detecting a cycle in a directed graph.

**Time:** $O(V + E)$ · **Space:** $O(V + E)$

**Look for:** "prerequisite", "course", "ordering", "dependencies", "schedule"

```python
graph = defaultdict(list)
indegree = [0] * n

for a, b in edges:                      # b must come before a
    graph[b].append(a)
    indegree[a] += 1

queue = deque(i for i in range(n) if indegree[i] == 0)
order = []

while queue:
    node = queue.popleft()
    order.append(node)
    for nxt in graph[node]:
        indegree[nxt] -= 1
        if indegree[nxt] == 0:
            queue.append(nxt)

return len(order) == n                  # False means there is a cycle
```

## Union Find

**Best for:** Connected components, or detecting a cycle in an undirected graph.

**Time:** $O(\alpha(n))$ · **Space:** $O(n)$ (per operation, practically O(1))

**Look for:** "redundant", "additional edge", "province", "indirectly connected", "connected components", "group"

```python
parent = list(range(n))

def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]   # path compression
        x = parent[x]
    return x

def union(a, b):
    ra, rb = find(a), find(b)
    if ra == rb:
        return False                    # already connected: cycle
    parent[ra] = rb
    return True
```

## Dijkstra's Algorithm

**Best for:** Shortest path with **weighted** (non-negative) edges, and A* path planning on a grid.

**Time:** $O(E \log V)$ · **Space:** $O(V + E)$

**Look for:** "weighted", "travel times", "shortest path", "minimum time", "cheapest", "minimum effort", "signal", "path planning", "clear path"

```python
graph = defaultdict(list)
for u, v, w in edges:
    graph[u].append((v, w))

dist = {start: 0}
heap = [(0, start)]                     # (distance, node)

while heap:
    d, node = heapq.heappop(heap)
    if d > dist.get(node, float('inf')):
        continue                        # stale entry
    for nei, w in graph[node]:
        nd = d + w
        if nd < dist.get(nei, float('inf')):
            dist[nei] = nd
            heapq.heappush(heap, (nd, nei))
```

**A\*:** the same loop, but order the heap by `distance + h(node)`, where `h` is a never-overestimating guess of the distance left (e.g. Manhattan distance to the goal on a grid). It explores toward the goal first.

```python
h = lambda r, c: abs(r - goal[0]) + abs(c - goal[1])
heap = [(h(*start), 0, start)]          # (distance + guess, distance, cell)
```

## Structure Traversal (See Step 2)

**Note:** No complex algorithmic trick was detected. You likely just need to loop over the data structure identified in Step 2.

```python
# 1. Standard Array Traversal
def traverseArray(nums):
    for i in range(len(nums)):
        # process nums[i]
        pass

# 2. Standard Linked List Traversal
def traverseLinkedList(head):
    curr = head
    while curr is not None:
        # process curr.val
        curr = curr.next
```

## Heap & Priority Queue

**Best for:** "Top K" elements, running median, sorting dynamically.

```python
import heapq

heap = []
heapq.heappush(heap, value)   # add an item, O(log N)
smallest = heapq.heappop(heap)  # remove + return smallest, O(log N)

# No max-heap in Python - push negated values to simulate one
```

## Top K

**Best for:** The k largest, smallest, closest, or most frequent items.

**Time:** $O(n \log k)$ · **Space:** $O(k)$

**Look for:** "kth largest", "k closest", "top k", "k most frequent", "kth smallest", "k largest"

```python
heap = []

for x in arr:
    heapq.heappush(heap, x)
    if len(heap) > k:
        heapq.heappop(heap)             # drop the smallest

return heap[0]                          # kth largest
```

**Tip:** a min-heap of size k keeps the k largest items.

## Two Heaps

**Best for:** Running median, or splitting data into a lower and upper half.

**Time:** $O(\log n)$ · **Space:** $O(n)$ (per add; median is O(1))

**Look for:** "median", "middle value"

```python
low, high = [], []                      # max-heap (negated), min-heap

def add(num):
    heapq.heappush(low, -num)
    heapq.heappush(high, -heapq.heappop(low))   # move largest of low to high
    if len(high) > len(low):
        heapq.heappush(low, -heapq.heappop(high))

def median():
    if len(low) > len(high):
        return -low[0]
    return (-low[0] + high[0]) / 2
```

## K-Way Merge

**Best for:** Merging k sorted lists or arrays.

**Time:** $O(N \log k)$ · **Space:** $O(k)$ (N = total elements)

**Look for:** "merge k", "k sorted", "k linked-list", "k linked list", "most recent", "news feed", "feed"

```python
heap = []
for i, node in enumerate(lists):
    if node:
        heapq.heappush(heap, (node.val, i, node))

dummy = tail = ListNode()

while heap:
    val, i, node = heapq.heappop(heap)
    tail.next = node
    tail = node
    if node.next:
        heapq.heappush(heap, (node.next.val, i, node.next))

return dummy.next
```

## Math & Geometry

**Best for:** Digit manipulation, matrix operations, points and vectors.

```python
n % 10                                  # last digit
n // 10                                 # drop the last digit
q, r = divmod(n, k)                     # quotient and remainder
a % b == 0                              # a is divisible by b
math.gcd(a, b)                          # greatest common divisor
```

```python
INT_MAX, INT_MIN = 2**31 - 1, -2**31    # 32-bit limits (overflow checks)
int(a / b)                              # divide, truncate toward zero
-7 // 2                                 # -4: floor division rounds down
```

## Digit Manipulation

**Best for:** Reversing numbers, palindrome numbers, or summing digits.

**Time:** $O(\log n)$ · **Space:** $O(1)$ (one step per digit)

**Look for:** "digit", "reverse", "palindrome", "32-bit", "power", "pow", "exponent"

```python
res = 0

while n > 0:
    digit = n % 10                      # last digit
    res = res * 10 + digit              # append it to the result
    n //= 10                            # drop the last digit
```

## Matrix Traversal

**Best for:** Rotating, transposing, or spiraling through a 2D grid.

**Time:** $O(n^2)$ · **Space:** $O(1)$ (in place)

**Look for:** "matrix", "rotate", "spiral", "90 degrees", "image"

```python
# Rotate 90° clockwise: transpose, then reverse each row
n = len(matrix)

for i in range(n):
    for j in range(i + 1, n):
        matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]

for row in matrix:
    row.reverse()
```

## Vectors

**Best for:** Points and directions: collinearity, distances, areas, squares and rectangles.

**Time:** $O(1)$ per check · **Space:** $O(1)$

**Look for:** "points", "coordinates", "straight line", "square", "rectangle", "triangle", "distance", "angle"

```python
def cross(o, a, b):                     # > 0: left turn, < 0: right turn, 0: collinear
    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])

def dist2(a, b):                        # squared distance: no sqrt, no float errors
    return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2

area = abs(cross(a, b, c)) / 2          # triangle area
```

**Tip:** compare squared distances and use cross products instead of slopes, so you never divide by zero.

## Fast Power

**Best for:** Computing $x^n$ in $O(\log n)$.

**Time:** $O(\log n)$ · **Space:** $O(1)$

**Look for:** "power", "pow", "raised", "exponent"

```python
def power(x, n):
    if n < 0:
        x, n = 1 / x, -n
    res = 1
    while n:
        if n & 1:
            res *= x                    # odd: use the current base once
        x *= x                          # square the base
        n >>= 1
    return res
```

## Trie (Prefix Tree)

**Best for:** String matching, prefix checking, and word dictionaries.

```python
class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        curr = self.root
        for char in word:
            if char not in curr.children:
                curr.children[char] = TrieNode()
            curr = curr.children[char]
        curr.is_end = True

    def search(self, word: str) -> bool:
        curr = self.root
        for char in word:
            if char not in curr.children:
                return False
            curr = curr.children[char]
        return curr.is_end
```

## Ad-Hoc / Brute Force

**Best for:** Small constraints ($N \le 100$) where no obvious optimal pattern exists. Try all possibilities.

```python
def bruteForce(nums):
    n = len(nums)
    best_ans = 0
    
    # Check every possible pair or combination
    for i in range(n):
        for j in range(i + 1, n):
            # Evaluate nums[i] and nums[j]
            pass
            
    return best_ans
```

## Stack and Queue

**Best for:** Valid parentheses, undo operations, parsing nested structures.

```python
stack = []

stack.append(x)                         # push
stack.pop()                             # pop
stack[-1]                               # peek
not stack                               # is empty
```

```python
queue = deque()                         # from collections import deque

queue.append(x)                         # enqueue
queue.popleft()                         # dequeue
queue[0]                                # peek
not queue                               # is empty
```

**Note:** Don't use `list.pop(0)` as a queue. It's $O(N)$, while `deque.popleft()` is $O(1)$.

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
res = [0] * len(nums)
stack = []                              # indices, values decreasing

for i, num in enumerate(nums):
    while stack and nums[stack[-1]] < num:
        j = stack.pop()
        res[j] = i - j                  # distance to the next greater
    stack.append(i)
```

## Expression Evaluation

**Best for:** Evaluating postfix (RPN) or calculator-style expressions.

**Time:** $O(n)$ · **Space:** $O(n)$

**Look for:** "reverse polish notation", "expression", "evaluate", "operators", "calculator"

```python
stack = []

for token in tokens:
    if token in ('+', '-', '*', '/'):
        b, a = stack.pop(), stack.pop()
        if token == '+':
            stack.append(a + b)
        elif token == '-':
            stack.append(a - b)
        elif token == '*':
            stack.append(a * b)
        else:
            stack.append(int(a / b))    # truncate toward zero
    else:
        stack.append(int(token))

return stack[0]
```