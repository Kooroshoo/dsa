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

**Best for:** Checking palindromes and pair sums in sorted arrays.

**Time:** $O(n)$ · **Space:** $O(1)$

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

**Best for:** Editing an array in place.

**Time:** $O(n)$ · **Space:** $O(1)$

```python
slow = 0

for fast in range(len(arr)):
    if ...:                             # keep arr[fast]
        arr[slow], arr[fast] = arr[fast], arr[slow]
        slow += 1

return slow
```

## Sliding Window

**Best for:** Finding the best contiguous subarray or substring.

**Time:** $O(n)$ · **Space:** $O(k)$ (k = items in the window)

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

**Best for:** Finding the smallest or largest value that works.

**Time:** $O(n \log R)$ · **Space:** $O(1)$ (R = range of answers, each check is O(n))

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

**Best for:** Matching opening and closing pairs.

**Time:** $O(n)$ · **Space:** $O(n)$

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

**Best for:** Finding the next greater or smaller item.

**Time:** $O(n)$ · **Space:** $O(n)$ (each index is pushed and popped once)

```python
stack = []                              # indices, values decreasing

for i, x in enumerate(arr):
    while stack and arr[stack[-1]] < x:
        j = stack.pop()
        ...                             # x is the next greater for arr[j]
    stack.append(i)
```

## DFS :: Depth-First Search

**Best for:** Exploring one path at a time.

```python
visited = {start}
stack = [start]

while stack:
    node = stack.pop()
    ...                                 # do something with node

    for neighbour in ...:               # nodes next to this one
        if neighbour not in visited:
            visited.add(neighbour)
            stack.append(neighbour)
```

```python
visited = set()

def dfs(node):
    visited.add(node)
    ...                                 # do something with node

    for neighbour in ...:               # nodes next to this one
        if neighbour not in visited:
            dfs(neighbour)
```

**Note:** Recursion is more common.

## Tree DFS :: Tree Depth-First Search

**Best for:** Visiting every node in a tree.

**Time:** $O(n)$ · **Space:** $O(h)$ (h = tree height)

```python
def dfs(node):
    if not node:
        return ...

    # print(node.val)                   # pre-order
    left = dfs(node.left)
    # print(node.val)                   # in-order
    right = dfs(node.right)
    # print(node.val)                   # post-order

    return ...                          # result for this subtree
```

**Note:** No `visited` set needed: a tree has no cycles.

## Grid DFS :: Grid Depth-First Search

**Best for:** Visiting every connected cell on a grid.

**Time:** $O(m \cdot n)$ · **Space:** $O(m \cdot n)$

```python
rows, cols = len(grid), len(grid[0])
visited = set()
stack = [(start_r, start_c)]

while stack:
    r, c = stack.pop()

    if not (0 <= r < rows and 0 <= c < cols):
        continue
    if (r, c) in visited or ...:
        continue

    visited.add((r, c))

    stack.append((r + 1, c))            # down
    stack.append((r - 1, c))            # up
    stack.append((r, c + 1))            # right
    stack.append((r, c - 1))            # left
```

```python
rows, cols = len(grid), len(grid[0])
visited = set()

def dfs(r, c):
    if not (0 <= r < rows and 0 <= c < cols):
        return
    if (r, c) in visited or ...:
        return

    visited.add((r, c))

    dfs(r + 1, c)                       # down
    dfs(r - 1, c)                       # up
    dfs(r, c + 1)                       # right
    dfs(r, c - 1)                       # left
```

## Graph DFS :: Graph Depth-First Search

**Best for:** Visiting every connected node in a graph.

**Time:** $O(V + E)$ · **Space:** $O(V + E)$

```python
graph = {node: [] for node in range(n)}

for a, b in edges:
    graph[a].append(b)
    graph[b].append(a)                  # skip for directed graphs

visited = set()
stack = [start]

while stack:
    node = stack.pop()

    if node in visited:
        continue

    visited.add(node)

    for neighbour in graph[node]:
        stack.append(neighbour)
```

```python
graph = {node: [] for node in range(n)}

for a, b in edges:
    graph[a].append(b)
    graph[b].append(a)                  # skip for directed graphs

visited = set()

def dfs(node):
    if node in visited:
        return

    visited.add(node)

    for neighbour in graph[node]:
        dfs(neighbour)
```

## Backtracking

**Best for:** Generating every subset, permutation or combination.

**Time:** $O(n \cdot 2^n)$ · **Space:** $O(n)$ (recursion depth)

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

**Best for:** Exploring one level at a time.

```python
queue = deque([start])                  # from collections import deque
visited = {start}

while queue:
    node = queue.popleft()
    ...                                 # do something with node

    for neighbour in ...:               # nodes next to this one
        if neighbour not in visited:
            visited.add(neighbour)
            queue.append(neighbour)
```

## Tree BFS :: Tree Breadth-First Search

**Best for:** Visiting a tree level by level.

**Time:** $O(n)$ · **Space:** $O(w)$ (w = widest level)

```python
queue = deque([root])

while queue:
    for _ in range(len(queue)):         # one level
        node = queue.popleft()
        ...                             # do something with node

        if node.left:
            queue.append(node.left)
        if node.right:
            queue.append(node.right)
```

## Grid BFS :: Grid Breadth-First Search

**Best for:** Finding the fewest steps on a grid.

**Time:** $O(m \cdot n)$ · **Space:** $O(m \cdot n)$

```python
queue = deque([start])
visited = {start}
steps = 0

while queue:
    for _ in range(len(queue)):         # cells at this distance
        r, c = queue.popleft()
        ...                             # reached the goal? return steps

        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in visited:
                visited.add((nr, nc))
                queue.append((nr, nc))
    steps += 1
```

## Graph BFS :: Graph Breadth-First Search

**Best for:** Finding the fewest steps between nodes.

**Time:** $O(V + E)$ · **Space:** $O(V + E)$

```python
graph = {node: [] for node in range(n)}

for a, b in edges:
    graph[a].append(b)
    graph[b].append(a)                  # skip for directed graphs

queue = deque([start])
visited = {start}

while queue:
    node = queue.popleft()
    ...                                 # do something with node

    for neighbour in graph[node]:
        if neighbour not in visited:
            visited.add(neighbour)
            queue.append(neighbour)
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

**Best for:** Finding the k largest, smallest or most frequent items.

**Time:** $O(n \log k)$ · **Space:** $O(k)$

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

**Best for:** Building each answer from the previous ones.

**Time:** $O(n)$ · **Space:** $O(n)$ (O(1) keeping only the last two values)

```python
dp = [0] * (n + 1)                      # dp[i] = answer for the first i items
dp[0], dp[1] = ..., ...                 # base cases

for i in range(2, n + 1):
    dp[i] = ...                         # from dp[i - 1] and dp[i - 2]

return dp[n]
```

## 2D DP :: 2D Dynamic Programming

**Best for:** Building a grid of answers from its neighbours.

**Time:** $O(m \cdot n)$ · **Space:** $O(m \cdot n)$ (O(n) keeping only the previous row)

```python
m, n = len(a), len(b)
dp = [[0] * (n + 1) for _ in range(m + 1)]  # dp[i][j] = answer for a[:i], b[:j]

for i in range(1, m + 1):
    for j in range(1, n + 1):
        dp[i][j] = ...                  # from dp[i-1][j], dp[i][j-1], dp[i-1][j-1]

return dp[m][n]
```

**Unique Paths:** `dp[r][c] = dp[r - 1][c] + dp[r][c - 1]`.
